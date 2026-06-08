import React from 'react'

const FullScreenNav = ({ closeMenu }) => {
    return (
        <div className='fixed top-0 left-0 z-[999] h-screen w-full bg-black text-white overflow-y-auto'>

            {/* CLOSE BUTTON */}
            <button
                onClick={closeMenu}
                className='fixed top-6 right-8 z-[1000] text-5xl font-bold hover:text-red-500'
            >
                ✕
            </button>

            <div className='mt-[20vh] px-10 pb-20'>

                <h1 className='uppercase text-6xl font-bold mb-10'>
                    Projects
                </h1>

                <div className='flex flex-col gap-10'>

                    {/* LINE 1: TEXT + IMAGE INLINE */}
                    <div className='flex items-center gap-6 flex-wrap'>

                         <h2 className='whitespace-nowrap font-[font2] lg:text-[8vw] text-5xl  text-center lg:leading-[0.8] lg:pt-10 pt-4 uppercase'>Pour Tout voir</h2>
                                <img className='lg:h-36 h-14 rounded-full shrink-0 lg:w-96 w-32 object-cover' src="https://k72.ca/uploads/caseStudies/WIDESCAPE/WS---K72.ca---MenuThumbnail-640x290.jpg" alt="" />
                                <h2 className='whitespace-nowrap font-[font2] lg:text-[8vw] text-5xl  text-center lg:leading-[0.8] lg:pt-10 pt-4 uppercase'>Pour Tout voir</h2>
                                <img className='lg:h-36 h-14 rounded-full shrink-0 lg:w-96 w-32 object-cover' src="https://k72.ca/uploads/caseStudies/PJC/Thumbnails/PJC_SiteK72_Thumbnail_640x290-640x290.jpg" alt="" />
                    </div>

                    {/* LINE 2 */}
                    <div className='flex items-center'>

                        <h2 className='uppercase text-6xl font-bold'>
                            POUR
                        </h2>

                    </div>

                </div>
            </div>
        </div>
    )
}

export default FullScreenNav