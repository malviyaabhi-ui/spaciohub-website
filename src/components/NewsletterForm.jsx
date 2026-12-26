import React, { useState } from 'react'
import { sendLead, LEAD_FALLBACK } from '../lib/sendLead'

// Newsletter sign-up, used in the footer and on the blog page. The address is
// saved in Formello, and "subscribed" only shows once it was really saved.
export default function NewsletterForm({ source, center }) {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState('idle') // idle | sending | done | error
  const justifyContent = center ? 'center' : 'flex-start'

  const submit = async e => {
    e.preventDefault()
    if (status === 'sending') return
    setStatus('sending')
    try {
      await sendLead(source, { email })
      setStatus('done')
    } catch {
      setStatus('error')
    }
  }

  if (status === 'done') return (
    <div role="status" style={{ color:'#00c07a', fontSize:13, fontWeight:600, display:'flex', alignItems:'center', justifyContent, gap:6 }}>
      <span>✓</span> You are subscribed. Thanks!
    </div>
  )

  return (
    <form onSubmit={submit} style={{ display:'flex', gap:8, flexWrap:'wrap', justifyContent }}>
      <input type="email" name="email" autoComplete="email" aria-label="Email address" value={email} onChange={e=>setEmail(e.target.value)} placeholder="your@email.com" required
        style={{ flex:1, minWidth:180, background:'#1e293b', border:'1px solid #334155', borderRadius:8, padding:'10px 14px', fontSize:13, color:'#fff', fontFamily:'Inter,sans-serif', outline:'none' }}
        onFocus={e=>e.target.style.borderColor='#00c07a'} onBlur={e=>e.target.style.borderColor='#334155'} />
      <button type="submit" className="btn btn-primary" disabled={status === 'sending'} style={{ padding:'9px 20px', fontSize:13 }}>
        {status === 'sending' ? 'Sending…' : 'Subscribe'}
      </button>
      {status === 'error' && <p role="alert" style={{ width:'100%', fontSize:12, color:'#fca5a5', margin:0 }}>{LEAD_FALLBACK}</p>}
    </form>
  )
}
