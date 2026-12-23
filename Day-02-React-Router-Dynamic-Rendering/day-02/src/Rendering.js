import React from 'react'

export default function Rendering() {
    const loggedIn = true
  return (
    <div>
        <h1>{loggedIn ? "Welcome": "Please Login"}</h1>
    </div>
  )
}

