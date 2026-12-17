import { mailConfigured, sendMail } from '../services/mail.service.js'
import { addMessage } from '../services/messages.service.js'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const THANKS = 'Thanks! Your message has been sent.'

// POST /api/v1/contact  { name, email, subject?, message, website? }
// `website` is a honeypot: real visitors never see the field, bots fill it in.
// Every message is saved for the admin inbox; it is also emailed when SMTP is set up.
export async function sendContact(req, res, next) {
  try {
    const { name = '', email = '', subject = '', message = '', website = '' } = req.body ?? {}

    if (website) {
      return res.json({ status: true, message: THANKS })
    }

    const errors = {}
    if (typeof name !== 'string' || name.trim().length < 2 || name.length > 100) errors.name = 'Please enter your name.'
    if (typeof email !== 'string' || !EMAIL_RE.test(email) || email.length > 200) errors.email = 'Please enter a valid email.'
    if (typeof subject !== 'string' || subject.length > 150) errors.subject = 'Subject is too long.'
    if (typeof message !== 'string' || message.trim().length < 10 || message.length > 5000) {
      errors.message = 'Message must be 10 to 5000 characters.'
    }
    if (Object.keys(errors).length) {
      return res.status(422).json({ status: false, message: 'Please fix the highlighted fields.', errors })
    }

    const entry = {
      name: name.trim(),
      email: email.trim(),
      subject: subject.trim(),
      message: message.trim(),
    }
    await addMessage(entry)

    if (mailConfigured()) {
      // The message is already saved, so a mail failure is logged, not shown to the visitor.
      sendMail({
        replyTo: `${entry.name} <${entry.email}>`,
        subject: `[Portfolio] ${entry.subject || 'New message'} from ${entry.name}`,
        text: `Name: ${entry.name}\nEmail: ${entry.email}\n\n${entry.message}`,
      }).catch((err) => console.error('Contact mail failed:', err.message))
    }

    res.json({ status: true, message: THANKS })
  } catch (err) {
    next(err)
  }
}
