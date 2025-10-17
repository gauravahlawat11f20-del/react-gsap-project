import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { ScrollTrigger , SplitText } from 'gsap/all'
import gsap from 'gsap'

gsap.registerPlugin(ScrollTrigger,SplitText)

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <div className='main-container h-[100vh]'>
    <h1 className='main-text text-indigo-500 text-4xl font-bold'>HEY THERE</h1>
    </div>
    
    </>

  )
}

export default App
