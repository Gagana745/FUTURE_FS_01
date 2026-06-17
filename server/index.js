import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import nodemailer from 'nodemailer'

dotenv.config()
const app = express()
app.use(cors())
app.use(express.json())

app.post('/api/contact', async (req, res) => {
  const { name, email, message } = req.body
  if(!name || !email || !message) return res.status(400).json({ error: 'Missing fields' })

  try{
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT) || 587,
      secure: process.env.SMTP_SECURE === 'true',
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS
      }
    })

    await transporter.sendMail({
      from: `${name} <${email}>`,
      to: process.env.CONTACT_EMAIL,
      subject: `Portfolio Contact from ${name}`,
      text: message,
      html: `<p>${message.replace(/\n/g, '<br/>')}</p><p>Reply to: ${email}</p>`
    })

    res.json({ ok: true })
  }catch(err){
    console.error(err)
    res.status(500).json({ error: 'Failed to send' })
  }
})

const port = process.env.PORT || 4000
app.listen(port, () => console.log('Server listening on', port))
