import { useEffect, useState } from 'react'
import './App.css'
import Header from './components/Header'
import Footer from './components/Footer'
import Stopwatch from './components/Stopwatch'
import Timer from './components/Timer'

function App() {
  const [selectedMenu, setSelectedMenu] = useState('stopwatch')

  return (
    <>
      <main className='w-[80vw] h-[80vh] border rounded-2xl bg-white overflow-hidden'>
        <Header setSelectedMenu={setSelectedMenu}/>
        { selectedMenu === 'stopwatch' && <Stopwatch /> }
        { selectedMenu === 'timer' && <Timer /> }
        <Footer />
      </main>
    </>
  )
}

export default App
