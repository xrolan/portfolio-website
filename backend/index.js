import express from 'express';
import nodemailer from 'nodemailer';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();

// ✅ CORS — ngrok + localhost safe
app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin) return callback(null, true);

      if (
        origin === process.env.REACT_APP_API_URL_FE ||
        origin.includes('.vercel.app') ||
        origin.includes('.ngrok-free.app') ||
        origin.includes('.ngrok-free.dev')
      ) {
        return callback(null, true);
      }

      return callback(new Error('Not allowed by CORS'));
    },
    methods: ['POST', 'OPTIONS'],
    allowedHeaders: ['Content-Type'],
  }),
);

app.get('/', (req, res) => {
  res.send('Backend is running!');
});

app.use(express.json());

app.post('/contact', async (req, res) => {
  const { name, email, message } = req.body;
  console.log('Incoming request body:', req.body);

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
});

const PORT = process.env.PORT;

app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});