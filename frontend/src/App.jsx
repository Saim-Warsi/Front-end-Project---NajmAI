import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './components/Navbar'
import HeaderSection from './components/HeaderSection'
import Carousel from './components/Carousel'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
   <Navbar />
   <HeaderSection />
   <Carousel />
    </>
  )
}

export default App
