import { useState } from 'react'
import Header from './components/Header'
import Index from './pages/index'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Header /> 
      <Index />

    </>
  )
}

export default App
