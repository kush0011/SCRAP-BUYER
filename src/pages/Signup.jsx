import React from 'react'
import Login from '../pages/Login'

// The Login component handles both login and signup modes using a sliding animation.
// We render it here so that navigating to /signup correctly sets the location path,
// allowing the Login component to initialize in 'signup' mode.
export default function Signup() {
  return <Login />
}
