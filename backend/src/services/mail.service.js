import nodemailer from 'nodemailer'

let transporter

export const mailConfigured = () =>
  Boolean(process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS && process.env.CONTACT_TO)

function getTransporter() {
  transporter ??= nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 465),
    secure: true,
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
  })
  return transporter
}

export async function sendMail({ subject, text, replyTo }) {
  return getTransporter().sendMail({
    from: `Portfolio <${process.env.SMTP_USER}>`,
    to: process.env.CONTACT_TO,
    replyTo,
    subject,
    text,
  })
}
