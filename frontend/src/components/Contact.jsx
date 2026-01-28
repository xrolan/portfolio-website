import React, { useState } from 'react';
import {
  Github,
  Linkedin,
  Twitter,
  Instagram,
  Mail,
  Send,
  MapPin,
} from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { useToast } from '../hooks/use-toast';
import { personalInfo, socialLinks } from '../mock';

const API_URL = process.env.REACT_APP_API_URL;

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const res = await fetch(`${API_URL}/contact`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (!res.ok) {
        if (res.status === 429) {
          toast({
            title: 'Too many requests',
            description: 'You have sent 3 messages. Please try again in 15 minutes.',
            variant: 'destructive',
          });
        } else {
          throw new Error();
        }
        return;
      }

      toast({
        title: 'Message sent!',
        description: 'Thanks for reaching out. I’ll get back to you soon.',
      });

      setFormData({ name: '', email: '', message: '' });
    } catch {
      toast({
        title: 'Failed to send message (still in development comming soon)',
        variant: 'destructive',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const getIcon = (iconName) => {
    const icons = {
      github: Github,
      linkedin: Linkedin,
      instagram: Instagram,
      twitter: Twitter,
      mail: Mail,
    };
    return icons[iconName] || Mail;
  };

  return (
    <section id='contact' className='py-20 lg:py-32 bg-gray-50'>
      <div className='max-w-7xl mx-auto px-6 lg:px-8'>
        <div className='text-center mb-16'>
          <h2 className='text-4xl lg:text-5xl font-bold mb-4'>Get In Touch</h2>
          <p className='text-lg text-gray-600 max-w-2xl mx-auto'>
            Have a project in mind or want to collaborate? I'd love to hear from
            you.
          </p>
        </div>

        <div className='grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto'>
          {/* Left: Contact Info */}
          <div>
            <h3 className='text-2xl font-bold mb-6'>Let's Connect</h3>
            <p className='text-gray-600 mb-8 leading-relaxed'>
              I'm always open to discussing new projects, creative ideas, or
              opportunities to be part of your vision.
            </p>

            <div className='space-y-4 mb-8'>
              <div className='flex items-center gap-3'>
                <Mail className='w-5 h-5 text-gray-400' />
                <a
                  href={`mailto:${personalInfo.email}`}
                  className='text-gray-700 hover:text-black'
                >
                  {personalInfo.email}
                </a>
              </div>
              <div className='flex items-center gap-3'>
                <MapPin className='w-5 h-5 text-gray-400' />
                <span className='text-gray-700'>{personalInfo.location}</span>
              </div>
            </div>

            {/* Social Links */}
            <div className='space-y-3'>
              <p className='text-sm font-semibold text-gray-500 uppercase tracking-wide'>
                Follow Me
              </p>
              <div className='flex gap-4'>
                {socialLinks.map((social) => {
                  const Icon = getIcon(social.icon);
                  return (
                    <a
                      key={social.name}
                      href={social.url}
                      target='_blank'
                      rel='noopener noreferrer'
                      className='p-3 border border-gray-300 rounded-lg hover:bg-black hover:text-white hover:border-black transition-all duration-300 hover:-translate-y-1'
                      aria-label={social.name}
                    >
                      <Icon className='w-5 h-5' />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right: Contact Form */}
          <div className='bg-white p-8 rounded-2xl shadow-sm border border-gray-200'>
            <form onSubmit={handleSubmit} className='space-y-6'>
              <div>
                <label
                  htmlFor='name'
                  className='block text-sm font-medium mb-2'
                >
                  Name
                </label>
                <Input
                  id='name'
                  name='name'
                  value={formData.name}
                  onChange={handleChange}
                  required
                  minLength={2}
                  maxLength={50}
                  placeholder='John Doe'
                  className='border-gray-300 focus:border-black focus:ring-black'
                />
              </div>

              <div>
                <label
                  htmlFor='email'
                  className='block text-sm font-medium mb-2'
                >
                  Email
                </label>
                <Input
                  id='email'
                  name='email'
                  type='email'
                  value={formData.email}
                  onChange={handleChange}
                  required
                  maxLength={50}
                  pattern='[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$'
                  title='Please enter a valid email address'
                  placeholder='john@example.com'
                  className='border-gray-300 focus:border-black focus:ring-black'
                />
              </div>

              <div>
                <label
                  htmlFor='message'
                  className='block text-sm font-medium mb-2'
                >
                  Message
                </label>
                <Textarea
                  id='message'
                  name='message'
                  value={formData.message}
                  onChange={handleChange}
                  required
                  minLength={10}
                  maxLength={1000}
                  rows={5}
                  placeholder='Tell me about your project...'
                  className='border-gray-300 focus:border-black focus:ring-black resize-none'
                />
              </div>

              {/* Hidden honeypot field for bot protection */}
              <input
                type='text'
                name='honeypot'
                value=''
                onChange={() => {}}
                style={{
                  position: 'absolute',
                  left: '-9999px',
                  width: '1px',
                  height: '1px',
                }}
                tabIndex={-1}
                autoComplete='off'
                aria-hidden='true'
              />

              <Button
                type='submit'
                disabled={isSubmitting}
                className='w-full bg-black text-white hover:bg-gray-800 py-6'
              >
                {isSubmitting ? (
                  'Sending...'
                ) : (
                  <>
                    <Send className='w-4 h-4 mr-2' />
                    Send Message
                  </>
                )}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
