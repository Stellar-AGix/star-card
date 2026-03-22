'use client'
import { useState } from 'react'

const denominations = [10, 25, 50, 100, 200]
const redeemed = false

export default function Home() {
  const [selected, setSelected] = useState(50)
  const [code, setCode] = useState('')
  const [tab, setTab] = useState<'buy'|'redeem'>('buy')
  const [bought, setBought] = useState(false)
  const [redeemedOk, setRedeemedOk] = useState(false)

  return (
    <div style={{ minHeight: '100vh', background: '#1a0a0a' }}>
      <nav style={{ padding: '20px 40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #2e1010' }}>
        <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 24, fontWeight: 700, letterSpacing: 1 }}>Star<span style={{ color: '#f59e0b' }}>Card</span></div>
        <button style={{ background: '#f59e0b', border: 'none', borderRadius: 8, padding: '10px 20px', fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit', color: '#1a0a0a' }}>Connect Wallet</button>
      </nav>

      <div style={{ maxWidth: 600, margin: '0 auto', padding: '60px 24px' }}>
        <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 52, fontWeight: 700, textAlign: 'center', marginBottom: 8, lineHeight: 1.1 }}>Gift the future.</h1>
        <p style={{ textAlign: 'center', color: '#a07050', marginBottom: 40, fontSize: 15 }}>Stellar-powered gift cards. Redeemable anywhere, instantly.</p>

        <div style={{ display: 'flex', gap: 0, background: '#2e1010', borderRadius: 12, padding: 4, marginBottom: 32 }}>
          {(['buy', 'redeem'] as const).map(t => (
            <button key={t} onClick={() => setTab(t)} style={{ flex: 1, padding: '12px', background: tab === t ? '#f59e0b' : 'transparent', color: tab === t ? '#1a0a0a' : '#a07050', border: 'none', borderRadius: 10, fontWeight: 700, fontSize: 15, cursor: 'pointer', fontFamily: 'inherit', textTransform: 'capitalize', transition: 'all 0.2s' }}>{t === 'buy' ? 'Buy a Card' : 'Redeem Code'}</button>
          ))}
        </div>

        {tab === 'buy' && !bought && (
          <div style={{ background: '#2e1010', borderRadius: 20, padding: 32 }}>
            <div style={{ background: 'linear-gradient(135deg, #92400e, #1a0a0a)', borderRadius: 16, padding: '32px 28px', marginBottom: 28, position: 'relative', overflow: 'hidden' }}>
              <div style={{ fontSize: 12, letterSpacing: 2, color: '#f59e0b', marginBottom: 8 }}>STELLAR GIFT CARD</div>
              <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 56, fontWeight: 700, color: '#fdf0e0' }}>${selected}</div>
              <div style={{ fontSize: 12, color: '#a07050', marginTop: 8 }}>USDC · Stellar Network</div>
              <div style={{ position: 'absolute', right: 24, top: 24, fontSize: 40, opacity: 0.15 }}>★</div>
            </div>
            <div style={{ display: 'flex', gap: 8, marginBottom: 24, flexWrap: 'wrap' }}>
              {denominations.map(d => (
                <button key={d} onClick={() => setSelected(d)} style={{ flex: 1, minWidth: 70, padding: '12px 8px', background: selected === d ? '#f59e0b' : '#1a0a0a', color: selected === d ? '#1a0a0a' : '#fdf0e0', border: `1px solid ${selected === d ? '#f59e0b' : '#3e1a1a'}`, borderRadius: 10, fontWeight: 700, fontSize: 16, cursor: 'pointer', fontFamily: 'inherit', transition: 'all 0.2s' }}>${d}</button>
              ))}
            </div>
            <button onClick={() => setBought(true)} style={{ width: '100%', background: '#f59e0b', border: 'none', borderRadius: 12, padding: '16px', fontSize: 16, fontWeight: 700, color: '#1a0a0a', cursor: 'pointer', fontFamily: 'inherit' }}>Buy ${selected} Gift Card</button>
          </div>
        )}

        {tab === 'buy' && bought && (
          <div style={{ background: '#2e1010', borderRadius: 20, padding: 32, textAlign: 'center' }}>
            <div style={{ fontSize: 48, marginBottom: 16 }}>🎁</div>
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 28, marginBottom: 12 }}>Card Created!</h2>
            <div style={{ background: '#1a0a0a', borderRadius: 12, padding: '18px 24px', marginBottom: 20 }}>
              <div style={{ fontSize: 12, color: '#a07050', marginBottom: 8 }}>GIFT CODE</div>
              <div style={{ fontFamily: 'monospace', fontSize: 22, fontWeight: 700, letterSpacing: 4, color: '#f59e0b' }}>STAR-{Math.random().toString(36).substring(2,6).toUpperCase()}-{Math.random().toString(36).substring(2,6).toUpperCase()}</div>
            </div>
            <p style={{ color: '#a07050', fontSize: 14 }}>Share this code with anyone. Redeemable on Stellar instantly.</p>
          </div>
        )}

        {tab === 'redeem' && (
          <div style={{ background: '#2e1010', borderRadius: 20, padding: 32 }}>
            <label style={{ fontSize: 12, letterSpacing: 2, color: '#a07050', display: 'block', marginBottom: 12 }}>ENTER GIFT CODE</label>
            <input value={code} onChange={e => setCode(e.target.value.toUpperCase())} placeholder="STAR-XXXX-XXXX" style={{ width: '100%', background: '#1a0a0a', border: '1px solid #3e1a1a', borderRadius: 12, padding: '16px', color: '#fdf0e0', fontSize: 18, fontFamily: 'monospace', letterSpacing: 2, boxSizing: 'border-box', outline: 'none', marginBottom: 20 }} />
            <button onClick={() => code.length > 5 && setRedeemedOk(true)} style={{ width: '100%', background: '#f59e0b', border: 'none', borderRadius: 12, padding: '16px', fontSize: 16, fontWeight: 700, color: '#1a0a0a', cursor: 'pointer', fontFamily: 'inherit' }}>Redeem to Wallet</button>
            {redeemedOk && <div style={{ marginTop: 20, background: '#0f2a0f', border: '1px solid #166534', borderRadius: 12, padding: 16, color: '#4ade80', textAlign: 'center', fontWeight: 600 }}>✓ USDC added to your wallet!</div>}
          </div>
        )}
      </div>
    </div>
  )
}
