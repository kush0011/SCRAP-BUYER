import React, { useState, useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import authBg from '../assets/images/auth_bg.png'

import styles from './Login.module.css'

export default function Auth() {
  const location = useLocation()
  const [mode, setMode] = useState(() =>
    location.pathname === '/signup' ? 'signup' : 'login'
  )
  const navigate = useNavigate()

  // Parallax mouse position
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 })

  const handleMouseMove = (e) => {
    const { clientX, clientY } = e
    const x = (clientX / window.innerWidth) * 100
    const y = (clientY / window.innerHeight) * 100
    setMousePos({ x, y })
  }

  // Sync mode if user navigates via URL
  useEffect(() => {
    if (location.pathname === '/signup') setMode('signup')
    else setMode('login')
  }, [location.pathname])

  /* ── Login state ── */
  const [loginEmail, setLoginEmail] = useState('')
  const [loginPass, setLoginPass] = useState('')
  const [loginError, setLoginError] = useState('')
  const [loginLoading, setLoginLoading] = useState(false)

  /* ── Signup state ── */
  const [signName, setSignName] = useState('')
  const [signEmail, setSignEmail] = useState('')
  const [signPass, setSignPass] = useState('')
  const [signConfirm, setSignConfirm] = useState('')
  const [signError, setSignError] = useState('')
  const [signLoading, setSignLoading] = useState(false)
  const [signSuccess, setSignSuccess] = useState(false)

  /* ── Handlers ── */
  const handleLogin = async (e) => {
    e.preventDefault()
    if (!loginEmail || !loginPass) return setLoginError('Please fill in all fields')
    if (!/^\S+@\S+\.\S+$/.test(loginEmail)) return setLoginError('Invalid email format')
    setLoginError('')
    setLoginLoading(true)
    try {
      // TEMP — replace with real backend call
      if (loginEmail === 'test@test.com' && loginPass === '1234') {
        navigate('/')
      } else {
        setLoginError('Invalid credentials')
      }
    } catch {
      setLoginError('Something went wrong')
    } finally {
      setLoginLoading(false)
    }
  }

  const handleSignup = async (e) => {
    e.preventDefault()
    if (!signName || !signEmail || !signPass || !signConfirm) return setSignError('Please fill in all fields')
    if (!/^\S+@\S+\.\S+$/.test(signEmail)) return setSignError('Invalid email format')
    if (signPass.length < 6) return setSignError('Password must be at least 6 characters')
    if (signPass !== signConfirm) return setSignError('Passwords do not match')
    setSignError('')
    setSignLoading(true)
    try {
      // TEMP — replace with real backend call
      await new Promise((r) => setTimeout(r, 800))
      setSignSuccess(true)
      setTimeout(() => { setMode('login'); setSignSuccess(false) }, 1800)
    } catch {
      setSignError('Something went wrong')
    } finally {
      setSignLoading(false)
    }
  }

  const isSignup = mode === 'signup'

  return (
    <div className={styles.page} onMouseMove={handleMouseMove}>
      {/* Parallax Background Image */}
      <div
        className={styles.parallaxBg}
        style={{
          transform: `scale(1.1) translate(${(mousePos.x - 50) * -0.05}%, ${(mousePos.y - 50) * -0.05}%)`
        }}
      >
        <img src={authBg} alt="Scrapyard Background" />
        <div className={styles.bgOverlay} />
      </div>

      {/* Ambient glows */}
      <div className={`${styles.blob} ${styles.blob1}`} />
      <div className={`${styles.blob} ${styles.blob2}`} />
      <div className={`${styles.blob} ${styles.blob3}`} />

      <div className={`${styles.wrapper} ${isSignup ? styles.signupActive : ''}`}>

        {/* ── LOGIN FORM (right panel slot) ── */}
        <div className={`${styles.formPanel} ${styles.loginPanel}`}>
          <form onSubmit={handleLogin} noValidate className={styles.form}>

            <div className={styles.formIcon}>🔑</div>
            <h2 className={styles.formTitle}>Welcome Back</h2>
            <p className={styles.formSub}>Sign in to your SCRAP account</p>

            {loginError && <div className={styles.errorBox}>{loginError}</div>}

            <div className={styles.field}>
              <span className={styles.fieldIcon}>✉️</span>
              <input
                type="email"
                placeholder="Email address"
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                className={styles.input}
                required
              />
            </div>

            <div className={styles.field}>
              <span className={styles.fieldIcon}>🔒</span>
              <input
                type="password"
                placeholder="Password"
                value={loginPass}
                onChange={(e) => setLoginPass(e.target.value)}
                className={styles.input}
                required
              />
            </div>

            <div className={styles.forgotRow}>
              <a href="#" className={styles.forgotLink}>Forgot password?</a>
            </div>

            <button className={styles.submitBtn} disabled={loginLoading}>
              {loginLoading ? <span className={styles.spinner} /> : 'Sign In'}
            </button>

            <div className={styles.switchRow}>
              <span>Don't have an account?</span>
              <button type="button" className={styles.switchBtn} onClick={() => setMode('signup')}>
                Create one
              </button>
            </div>
          </form>
        </div>

        {/* ── SIGNUP FORM (left panel slot) ── */}
        <div className={`${styles.formPanel} ${styles.signupPanel}`}>
          <form onSubmit={handleSignup} noValidate className={styles.form}>

            <div className={styles.formIcon}>✨</div>
            <h2 className={styles.formTitle}>Create Account</h2>
            <p className={styles.formSub}>Join SCRAP — it's free</p>

            {signError && <div className={styles.errorBox}>{signError}</div>}
            {signSuccess && <div className={styles.successBox}>🎉 Account created! Redirecting…</div>}

            <div className={styles.field}>
              <span className={styles.fieldIcon}>👤</span>
              <input
                type="text"
                placeholder="Full name"
                value={signName}
                onChange={(e) => setSignName(e.target.value)}
                className={styles.input}
                required
              />
            </div>

            <div className={styles.field}>
              <span className={styles.fieldIcon}>✉️</span>
              <input
                type="email"
                placeholder="Email address"
                value={signEmail}
                onChange={(e) => setSignEmail(e.target.value)}
                className={styles.input}
                required
              />
            </div>

            <div className={styles.field}>
              <span className={styles.fieldIcon}>🔒</span>
              <input
                type="password"
                placeholder="Password (min 6 chars)"
                value={signPass}
                onChange={(e) => setSignPass(e.target.value)}
                className={styles.input}
                required
              />
            </div>

            <div className={styles.field}>
              <span className={styles.fieldIcon}>🔒</span>
              <input
                type="password"
                placeholder="Confirm password"
                value={signConfirm}
                onChange={(e) => setSignConfirm(e.target.value)}
                className={styles.input}
                required
              />
            </div>

            <button className={styles.submitBtn} disabled={signLoading || signSuccess}>
              {signLoading ? <span className={styles.spinner} /> : 'Create Account'}
            </button>

            <div className={styles.switchRow}>
              <span>Already have an account?</span>
              <button type="button" className={styles.switchBtn} onClick={() => setMode('login')}>
                Sign in
              </button>
            </div>
          </form>
        </div>

        {/* ── SLIDING OVERLAY ── */}
        <div className={styles.overlay}>
          {/* Left panel of overlay — shown when in login mode, prompts signup */}
          <div className={`${styles.overlayPanel} ${styles.overlayLeft}`}>
            <div className={styles.overlayContent}>
              <div className={styles.overlayLogo}>SCRAP</div>
              <h3>New Here?</h3>
              <p>Sign up and discover premium material sourcing tailored just for you.</p>
              <button
                className={styles.overlayBtn}
                onClick={() => setMode('signup')}
              >
                Sign Up
              </button>
            </div>
          </div>

          {/* Right panel of overlay — shown when in signup mode, prompts login */}
          <div className={`${styles.overlayPanel} ${styles.overlayRight}`}>
            <div className={styles.overlayContent}>
              <div className={styles.overlayLogo}>SCRAP</div>
              <h3>One of Us?</h3>
              <p>Already have an account? Sign in and pick up right where you left off.</p>
              <button
                className={styles.overlayBtn}
                onClick={() => setMode('login')}
              >
                Login
              </button>
            </div>
          </div>
        </div>

      </div>

      {/* ── MOBILE TAB SWITCHER ── */}
      <div className={styles.mobileTabs}>
        <button
          className={`${styles.mobileTab} ${!isSignup ? styles.mobileTabActive : ''}`}
          onClick={() => setMode('login')}
        >
          Login
        </button>
        <button
          className={`${styles.mobileTab} ${isSignup ? styles.mobileTabActive : ''}`}
          onClick={() => setMode('signup')}
        >
          Sign Up
        </button>
      </div>

      {/* ── MOBILE FORMS ── */}
      <div className={styles.mobileForms}>
        {!isSignup ? (
          <form onSubmit={handleLogin} noValidate className={`${styles.form} ${styles.mobileForm}`}>
            <div className={styles.formIcon}>🔑</div>
            <h2 className={styles.formTitle}>Welcome Back</h2>
            <p className={styles.formSub}>Sign in to your SCRAP account</p>
            {loginError && <div className={styles.errorBox}>{loginError}</div>}
            <div className={styles.field}>
              <span className={styles.fieldIcon}>✉️</span>
              <input type="email" placeholder="Email address" value={loginEmail} onChange={(e) => setLoginEmail(e.target.value)} className={styles.input} required />
            </div>
            <div className={styles.field}>
              <span className={styles.fieldIcon}>🔒</span>
              <input type="password" placeholder="Password" value={loginPass} onChange={(e) => setLoginPass(e.target.value)} className={styles.input} required />
            </div>
            <div className={styles.forgotRow}>
              <a href="#" className={styles.forgotLink}>Forgot password?</a>
            </div>
            <button className={styles.submitBtn} disabled={loginLoading}>
              {loginLoading ? <span className={styles.spinner} /> : 'Sign In'}
            </button>
          </form>
        ) : (
          <form onSubmit={handleSignup} noValidate className={`${styles.form} ${styles.mobileForm}`}>
            <div className={styles.formIcon}>✨</div>
            <h2 className={styles.formTitle}>Create Account</h2>
            <p className={styles.formSub}>Join SCRAP — it's free</p>
            {signError && <div className={styles.errorBox}>{signError}</div>}
            {signSuccess && <div className={styles.successBox}>🎉 Account created! Redirecting…</div>}
            <div className={styles.field}>
              <span className={styles.fieldIcon}>👤</span>
              <input type="text" placeholder="Full name" value={signName} onChange={(e) => setSignName(e.target.value)} className={styles.input} required />
            </div>
            <div className={styles.field}>
              <span className={styles.fieldIcon}>✉️</span>
              <input type="email" placeholder="Email address" value={signEmail} onChange={(e) => setSignEmail(e.target.value)} className={styles.input} required />
            </div>
            <div className={styles.field}>
              <span className={styles.fieldIcon}>🔒</span>
              <input type="password" placeholder="Password (min 6 chars)" value={signPass} onChange={(e) => setSignPass(e.target.value)} className={styles.input} required />
            </div>
            <div className={styles.field}>
              <span className={styles.fieldIcon}>🔒</span>
              <input type="password" placeholder="Confirm password" value={signConfirm} onChange={(e) => setSignConfirm(e.target.value)} className={styles.input} required />
            </div>
            <button className={styles.submitBtn} disabled={signLoading || signSuccess}>
              {signLoading ? <span className={styles.spinner} /> : 'Create Account'}
            </button>
          </form>
        )}
      </div>
    </div>
  )
}