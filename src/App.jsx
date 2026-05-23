import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [minute, setMinute] = useState(0)
  const [second, setSecond] = useState(0)
  const [centisecond, setCentisecond] = useState(0)
  const [laps, setLaps] = useState([])
  const [start, setStart] = useState(false)

  useEffect(() => {
      const interval = setInterval(() => {
        if (start) {
        setCentisecond((prev) => {
          if (prev === 99) {
            setSecond((prev) => {
              if (prev === 59) {
                setMinute((prev) => {
                  return prev + 1;
                })
                return 0;
              } else {
                return prev + 1;
              }
            })
            return 0;
          } else {
            return prev + 1;
          }
        })
        }
      }, 10)
    return () => clearInterval(interval)
  }, [start])

  const setLap = () => {
    setLaps((prev) => [...prev, {minute, second, centisecond}]);
  }

  const resetStopwatch = () => {
    setMinute(0)
    setSecond(0)
    setCentisecond(0)
    setLaps([])
    setStart(false)
  }

  return (
    <>
      <main className='w-[80vw] h-[80vh] border rounded-2xl bg-white overflow-hidden'>
        <section className="flex justify-between items-center h-[10%]">
          <div className="flex items-center">
            <button className='bg-[#f0f0f0] flex items-center gap-2 border-r py-4 px-6 font-bold overflow-hidden'>
              <span>
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-clock-icon lucide-clock"><circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" /></svg>
              </span>
              <span>Stopwatch</span>
            </button>
            <button className='flex items-center gap-2 border-r py-4 px-6'>
              <span>
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-timer-icon lucide-timer"><line x1="10" x2="14" y1="2" y2="2" /><line x1="12" x2="15" y1="14" y2="11" /><circle cx="12" cy="14" r="8" /></svg>
              </span>
              <span>Timer</span>
            </button>
          </div>
          <button className='border-l py-4 px-6'>
            <span className='border px-2 py-1 rounded-full'>Settings</span>
          </button>
        </section>
        <section className='border-y flex h-[80%] overflow-hidden'>
          <div className='left-section w-2/3 border-r flex flex-col items-center justify-center gap-8'>
            <div className="watch text-8xl font-stretch-110% mx-auto [font-variant-numeric:tabular-nums]">
              <span>{minute < 10 ? `0${minute}` : minute}</span>
              <span>:</span>
              <span>{second < 10 ? `0${second}` : second}</span>
              <span>:</span>
              <span>{centisecond < 10 ? `0${centisecond}` : centisecond}</span>
            </div>
            <div className="options flex items-center gap-4">
              <button
                onClick={() => {
                  resetStopwatch()
                }}
                className='border px-8 py-2 rounded-full'>Reset</button>
              <button
                onClick={() => {
                  setStart(!start)
                }}
                className='px-8 py-2 rounded-full bg-black text-white'>{start ? 'Stop' : 'Start'}</button>
              <button
                onClick={() => {
                  setLap()
                }}
                className='border px-8 py-2 rounded-full'>Lap</button>
            </div>
          </div>
          <div className='right-section w-1/3 overflow-y-auto'>
            <div className='border-b py-4 px-6'>LAPS & HISTORY</div>
            <div className="data">
              {
                laps.map((lap, index) => {
                  return (
                    <div key={index} className='flex items-center gap-3 text-2xl border-b py-4 px-6'>
                        <span>{index < 9 ? `0${index + 1}` : index + 1}.</span>
                        <span>{lap.minute < 10 ? `0${lap.minute}` : lap.minute}</span>
                        <span>:</span>
                        <span>{lap.second < 10 ? `0${lap.second}` : lap.second}</span>
                        <span>:</span>
                        <span>{lap.centisecond < 10 ? `0${lap.centisecond}` : lap.centisecond}</span>
                    </div>
                  )
                })
              }
            </div>
          </div>
        </section>
        <section className='h-[10%]'>
          Device ID: TYPE-MNGR-24
          Status: Application Ready
        </section>
      </main>
    </>
  )
}

export default App
