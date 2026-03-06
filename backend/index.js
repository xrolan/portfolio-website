import express from 'express';
import nodemailer from 'nodemailer';
import cors from 'cors';
import dotenv from 'dotenv';
dotenv.config();
import rateLimit from 'express-rate-limit';
import { body, validationResult } from 'express-validator';
import dns from 'dns';
import { promisify } from 'util';

import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const disposableDomains = require('disposable-email-domains');

import pkg from 'pg';

const { Pool } = pkg;
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: {
    rejectUnauthorized: false, // required for Supabase
  },
  // or manually:
  // user: process.env.DB_USER,
  // host: process.env.DB_HOST,
  // database: process.env.DB_NAME,
  // password: process.env.DB_PASS,
  // port: 5432,
});

const app = express();

const resolveMx = promisify(dns.resolveMx);

async function validateEmail(email) {
  const domain = email.split('@')[1];

  // Cek disposable email
  if (disposableDomains.includes(domain)) {
    return {
      valid: false,
      reason: 'Temporary email addresses are not allowed.',
    };
  }

  // Cek MX record
  try {
    const addresses = await resolveMx(domain);
    if (!addresses || addresses.length === 0) {
      return { valid: false, reason: 'Email domain does not exist.' };
    }
    return { valid: true };
  } catch (err) {
    return { valid: false, reason: 'Email domain does not exist.' };
  }
}

const allowedOrigins = [process.env.REACT_APP_API_URL_FE];
console.log('Allowed Origins:', allowedOrigins);
console.log('DATABASE_URL:', process.env.DATABASE_URL);
app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin) return callback(null, true);

      if (
        allowedOrigins.includes(origin) ||
        origin.includes('.ngrok-free.dev')
      ) {
        return callback(null, true);
      }

      return callback(new Error('Not allowed by CORS'));
    },
    methods: ['GET', 'POST', 'OPTIONS'],
    allowedHeaders: ['Content-Type'],
  }),
);

app.get('/', (req, res) => {
  res.send('Backend is running!');
});

app.use(express.json());

const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 3,
  handler: (req, res) => {
    res.status(429).json({
      success: false,
      error: 'Terlalu banyak percobaan. Silakan coba lagi dalam 15 menit.',
      retryAfter: '15 minutes',
    });
  },
  standardHeaders: true, // Kirim header RateLimit-*
  legacyHeaders: false,
});

app.post(
  '/contact',
  contactLimiter,
  [
    // Sanitize and validate - PREVENTS INJECTION
    body('name')
      .trim()
      .isLength({ min: 2, max: 50 })
      .withMessage('Name must be 2-50 characters')
      .escape() // Removes HTML/script tags
      .matches(/^[a-zA-Z\s'-]+$/)
      .withMessage('Name contains invalid characters'),

    body('email')
      .trim()
      .isEmail()
      .withMessage('Invalid email')
      .normalizeEmail()
      .isLength({ max: 50 }),

    body('message')
      .trim()
      .isLength({ min: 10, max: 1000 })
      .withMessage('Message must be 10-1000 characters')
      .escape() // Removes HTML/script tags
      .blacklist('<>'), // Additional XSS protection

    body('honeypot').isEmpty().withMessage('Bot detected'),
  ],
  async (req, res) => {
    const { name, email, message } = req.body;
    console.log('Incoming request body:', req.body);

    // ✅ Validate email
    const emailCheck = await validateEmail(email);
    if (!emailCheck.valid) {
      console.log('Email validation failed:', emailCheck.reason);
      return res.status(400).json({
        success: false,
        error: emailCheck.reason,
      });
    } else {
      console.log('Email validation succeed');
    }

    try {
      const transporter = nodemailer.createTransport({
        host: 'smtp.gmail.com',
        port: 587,
        secure: false,
        auth: {
          user: process.env.EMAIL_USER,
          pass: process.env.EMAIL_PASS,
        },
      });

      await transporter.sendMail({
        from: `"Portfolio Contact" <${process.env.EMAIL_USER}>`,
        to: process.env.EMAIL_USER,
        subject: `New message from ${name}`,
        text: `
Name: ${name}
Email: ${email}

Message:
${message}
`,
      });

      res.status(200).json({ success: true });
    } catch (err) {
      console.error('Email error:', err);
      res.status(500).json({ success: false });
    }
  },
);

app.get('/visitors', async (req, res) => {
  console.log('DATABASE_URL:', process.env.DATABASE_URL);

  try {
    const result = await pool.query(`
      UPDATE visitor_counter
      SET total_visitors = total_visitors + 1
      WHERE id = 1
      RETURNING total_visitors;
    `);

    res.json({
      success: true,
      total: result.rows[0].total_visitors,
    });
  } catch (error) {
    console.error('Visitor counter error:', error);
    res.status(500).json({ success: false });
  }
});

console.log('Visitor endpoint called');

const PORT = process.env.PORT || 5050;

app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});
