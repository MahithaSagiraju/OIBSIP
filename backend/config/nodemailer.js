import nodemailer from 'nodemailer';

const hasEmailConfig = Boolean(process.env.EMAIL_HOST && process.env.EMAIL_USER && process.env.EMAIL_PASS);

const transporter = hasEmailConfig ? nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: Number(process.env.EMAIL_PORT || 587),
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
}) : null;

export const sendEmail = async ({ to, subject, html }) => {
  if (!transporter || !to) return false;

  try {
    await transporter.sendMail({
      from: `"Pizza Delivery" <${process.env.EMAIL_USER}>`,
      to,
      subject,
      html,
    });
    return true;
  } catch (error) {
    console.error('Email error:', error.message);
    return false;
  }
};

export default transporter;
