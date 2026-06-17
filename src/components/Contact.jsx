import React, { useState } from 'react'
import axios from 'axios'

export default function Contact(){
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState('')

  function update(e){
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  async function submit(e){
    e.preventDefault()
    setStatus('sending')
    try{
      await axios.post('/api/contact', form)
      setStatus('sent')
      setForm({ name: '', email: '', message: '' })
    }catch(err){
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="section">
      <div className="container">
        <h2>Contact</h2>
        <form onSubmit={submit} className="contact-form">
          <label>Name<input name="name" value={form.name} onChange={update} required /></label>
          <label>Email<input name="email" value={form.email} onChange={update} required type="email" /></label>
          <label>Message<textarea name="message" value={form.message} onChange={update} required /></label>
          <button type="submit">Send</button>
          <p className="status">{status === 'sending' ? 'Sending...' : status === 'sent' ? 'Message sent — thank you!' : status === 'error' ? 'Error sending message.' : ''}</p>
        </form>
      </div>
    </section>
  )
}
