import { NextRequest, NextResponse } from 'next/server';

// Enable Edge Runtime for Cloudflare Pages compatibility
export const runtime = 'edge';

// Email configuration - CHANGE THESE TO YOUR DETAILS
// For production, use environment variables (see .env.local.example)
const EMAIL_CONFIG = {
  // Option 1: Use Resend (Recommended - Simple setup, free tier available)
  // Sign up at https://resend.com and get your API key
  RESEND_API_KEY: process.env.RESEND_API_KEY || 'YOUR_RESEND_API_KEY_HERE',
  RESEND_FROM_EMAIL: process.env.RESEND_FROM_EMAIL || 'onboarding@resend.dev', // Change to your verified domain email
  
  // Option 2: Use Gmail SMTP (Alternative)
  // You'll need to enable "App Passwords" in your Google Account
  SMTP_HOST: process.env.SMTP_HOST || 'smtp.gmail.com',
  SMTP_PORT: parseInt(process.env.SMTP_PORT || '587'),
  SMTP_USER: process.env.SMTP_USER || 'your-email@gmail.com', // Your Gmail address
  SMTP_PASS: process.env.SMTP_PASS || 'your-app-password', // Your Gmail app password (not regular password)
  
  // Where to send the form submissions
  TO_EMAIL: process.env.CONTACT_TO_EMAIL || 'your-business-email@company.com', // CHANGE THIS to your business email
  
  // Email subject prefix
  SUBJECT_PREFIX: process.env.EMAIL_SUBJECT_PREFIX || '[Website Contact]',
};

// Choose your email service: 'resend' or 'smtp'
const EMAIL_SERVICE: 'resend' | 'smtp' = (process.env.EMAIL_SERVICE as 'resend' | 'smtp') || 'resend';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, company, service, message } = body;

    // Validate required fields
    if (!name || !email || !service || !message) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Invalid email format' },
        { status: 400 }
      );
    }

    // Prepare email content
    const emailSubject = `${EMAIL_CONFIG.SUBJECT_PREFIX} New Contact Form Submission from ${name}`;
    const emailBody = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #2563eb;">New Contact Form Submission</h2>
        
        <div style="background-color: #f3f4f6; padding: 20px; border-radius: 8px; margin: 20px 0;">
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          ${company ? `<p><strong>Company:</strong> ${company}</p>` : ''}
          <p><strong>Service Interest:</strong> ${service}</p>
        </div>
        
        <div style="margin: 20px 0;">
          <h3 style="color: #374151;">Message:</h3>
          <p style="white-space: pre-wrap; line-height: 1.6;">${message}</p>
        </div>
        
        <hr style="border: none; border-top: 1px solid #e5e7eb; margin: 20px 0;">
        
        <p style="color: #6b7280; font-size: 14px;">
          This email was sent from your website contact form.
        </p>
      </div>
    `;

    // Send email based on selected service
    if (EMAIL_SERVICE === 'resend') {
      await sendEmailWithResend(emailSubject, emailBody, email, name);
    } else {
      await sendEmailWithSMTP(emailSubject, emailBody, email, name);
    }

    return NextResponse.json(
      { message: 'Email sent successfully!' },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error sending email:', error);
    return NextResponse.json(
      { error: 'Failed to send email. Please try again later.' },
      { status: 500 }
    );
  }
}

// Resend Email Service (Recommended)
async function sendEmailWithResend(
  subject: string,
  html: string,
  replyTo: string,
  fromName: string
) {
  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${EMAIL_CONFIG.RESEND_API_KEY}`,
    },
    body: JSON.stringify({
      from: EMAIL_CONFIG.RESEND_FROM_EMAIL,
      to: EMAIL_CONFIG.TO_EMAIL,
      subject: subject,
      html: html,
      reply_to: replyTo,
    }),
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`Resend API error: ${error}`);
  }

  return response.json();
}

// SMTP Email Service (Alternative - requires nodemailer)
async function sendEmailWithSMTP(
  subject: string,
  html: string,
  replyTo: string,
  fromName: string
) {
  // Note: To use SMTP, you need to install nodemailer
  // Run: npm install nodemailer
  // Then uncomment the code below:
  
  /*
  const nodemailer = require('nodemailer');
  
  const transporter = nodemailer.createTransport({
    host: EMAIL_CONFIG.SMTP_HOST,
    port: EMAIL_CONFIG.SMTP_PORT,
    secure: false,
    auth: {
      user: EMAIL_CONFIG.SMTP_USER,
      pass: EMAIL_CONFIG.SMTP_PASS,
    },
  });

  await transporter.sendMail({
    from: `"Website Contact Form" <${EMAIL_CONFIG.SMTP_USER}>`,
    to: EMAIL_CONFIG.TO_EMAIL,
    subject: subject,
    html: html,
    replyTo: replyTo,
  });
  */
  
  // Temporary placeholder until nodemailer is installed
  throw new Error('SMTP is selected but nodemailer is not installed. Please run: npm install nodemailer');
}
