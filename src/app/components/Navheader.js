import React from 'react'

function Navheader() {
  return (
    <header className='text-center'>
        <h1 className='text-4xl font-extrabold bg-gradient-to-r from-blue-400 via-violet-300 to-white-500 text-transparent
        bg-clip-text shadow-lg inline-block' style={{ filter: 'drop-shadow(0 0 10px rgba(235, 70, 150, 0.7))' }}>CUYFACE. PREDICT YOUR FACE</h1>
        <p>Analisis Berdasarkan Foto Selfie</p>
    </header>
  )
}

export default Navheader