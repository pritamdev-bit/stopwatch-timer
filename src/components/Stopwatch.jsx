import { useEffect, useState } from 'react'

function Stopwatch() {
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
        setLaps((prev) => [...prev, { minute, second, centisecond }]);
    }

    const resetStopwatch = () => {
        setMinute(0)
        setSecond(0)
        setCentisecond(0)
        setLaps([])
        setStart(false)
    }

    return (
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
    )
}

export default Stopwatch
