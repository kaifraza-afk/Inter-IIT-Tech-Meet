import React, { useRef, useState } from 'react'
import FullScreenNav from './FullScreenNav'

const Navbar = () => {
    const navGreenRef = useRef(null)
    const [showMenu, setShowMenu] = useState(false)

    return (
        <>
            <div className='fixed top-0 left-0 z-50 flex w-full items-start justify-between'>
                <div className='p-5 text-white text-2xl font-bold'>
                    Logo
                </div>

                <div
                    onMouseEnter={() => {
                        if (navGreenRef.current) {
                            navGreenRef.current.style.height = '100%'
                        }
                    }}
                    onMouseLeave={() => {
                        if (navGreenRef.current) {
                            navGreenRef.current.style.height = '0%'
                        }
                    }}
                    onClick={() => setShowMenu(true)}
                    className='relative h-16 w-[20vw] bg-black cursor-pointer overflow-hidden'
                >
                    <div
                        ref={navGreenRef}
                        className='absolute top-0 left-0 h-0 w-full bg-[#D3FD50] transition-all duration-300'
                    ></div>

                    <div className='relative z-10 flex h-full items-center justify-center text-white font-semibold'>
                        Menu
                    </div>
                </div>
            </div>

            {showMenu && (
                <FullScreenNav closeMenu={() => setShowMenu(false)} />
            )}
        </>
    )
}

export default Navbar