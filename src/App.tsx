import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { BrowserRouter as Route, Router, Routes } from 'react-router-dom'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Router>
        <Routes>
          <Route path = "/auth" element = {<Auth/>}></Route>
          <Route path = "/register" element = {<Register/>}></Route>
          <Route path = "/boards" element = {<Boards/>}></Route>
        </Routes>
      </Router>
    </>
  )
}

export default App
