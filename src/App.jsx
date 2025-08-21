import { useState } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import Highlight from './components/Highlight'
import Hero from './components/Hero'
import Model from './components/Model'
import Features from './components/Features'
import Chip from './components/Chip'
import Footer from './components/Footer'
function App() {

  return (
    <>
      <main className='bg-black h-screen w-screen'>
        <Navbar />
        <Hero />
        <Highlight />
        <Model />
        <Features />
        <Chip/>
        <Footer/>
      </main>
    </>
  )
}

export default App
