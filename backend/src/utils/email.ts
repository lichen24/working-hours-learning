import nodemailer from 'nodemailer'
import env from './env'

type EmailObject = {
  email: string
  subject: string
  text: string
}

const sendMail = async ({ email, subject, text }: EmailObject) => {
  if (!env.GMAIL_USERNAME || !env.GMAIL_PASSWORD) {
    console.log('Gmail username or password not provided, email not sent.')
    return
  }

  const nodemailerEmail = env.GMAIL_USERNAME
  const nodemailerPassword = env.GMAIL_PASSWORD

  const transporter = nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 587,
    secure: false,
    auth: {
      user: nodemailerEmail,
      pass: nodemailerPassword,
    },
  })
  const mailOptions = {
    from: nodemailerEmail,
    to: email,
    subject: subject,
    text: text,
  }

  await transporter.sendMail(mailOptions)
}

export const emailUtils = {
  sendMail,
}
