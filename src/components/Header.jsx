import React from 'react'

export default function Header({ setSelectedMenu }) {
    return (
        <section className="flex justify-between items-center h-[10%] overflow-hidden">
            <div className="flex items-center h-full">
                <button
                    onClick={() => setSelectedMenu('stopwatch')}
                    className='bg-[#f0f0f0] flex items-center gap-2 border-r py-4 px-6 font-bold overflow-hidden h-full'>
                    <span>
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-clock-icon lucide-clock"><circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" /></svg>
                    </span>
                    <span>Stopwatch</span>
                </button>

                <button
                    onClick={() => setSelectedMenu('timer')}
                    className='flex items-center gap-2 border-r py-4 px-6 h-full'>
                    <span>
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-timer-icon lucide-timer"><line x1="10" x2="14" y1="2" y2="2" /><line x1="12" x2="15" y1="14" y2="11" /><circle cx="12" cy="14" r="8" /></svg>
                    </span>
                    <span>Timer</span>
                </button>
            </div>
            <button className='border-l py-4 px-6 h-full'>
                <span className='border px-2 py-1 rounded-full'>Settings</span>
            </button>
        </section>
    )
}
