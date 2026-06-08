import React, { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { useLocation } from 'react-router-dom'

const Stairs = () => {
  const location = useLocation()
  const stairParentRef = useRef(null)

  useGSAP(() => {
    // Show overlay on every route change
    gsap.set(stairParentRef.current, {
      display: 'block'
    })

    // Reset stairs
    gsap.set('.stair', {
      yPercent: 0,
      height: '100%'
    })

    const tl = gsap.timeline()

    tl.from('.stair', {
      height: 0,
      duration: 1,
      stagger: 0.1
    })
      .to('.stair', {
        yPercent: -100,
        duration: 1,
        stagger: {
          amount: 0.3,
          from: 'end'
        }
      })
      .set(stairParentRef.current, {
        display: 'none'
      })

  }, { dependencies: [location.pathname] })

  return (
    <div
      ref={stairParentRef}
      className="fixed top-0 left-0 z-50 h-screen w-full pointer-events-none"
    >
      <div className="flex h-screen w-full">
        <div className="stair h-full w-1/5 bg-black"></div>
        <div className="stair h-full w-1/5 bg-white"></div>
        <div className="stair h-full w-1/5 bg-black"></div>
        <div className="stair h-full w-1/5 bg-white"></div>
        <div className="stair h-full w-1/5 bg-black"></div>
      </div>
    </div>
  )
}

export default Stairs