import React, { useState } from 'react'

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false)
  return (
<>
<div className='text-white montserrat py-2 md:py-6  px-6 md:px-20  flex items-center justify-between'>
        <div className="logo font-light flex items-center gap-x-1">
            {/* logo svg */}
             <svg
      width="25"
      height="25"
      viewBox="0 0 100 100"
      xmlns="http://www.w3.org/2000/svg"
    >
      <polygon
        points="50,5 95,27.5 95,72.5 50,95 5,72.5 5,27.5"
        fill="black"
        stroke="white"
        strokeWidth="15"
      />
            </svg>
            <h1 className='text-xl'>NajmAI</h1>
        </div>
      <div className="hidden items md:flex gap-x-10">
    <p className='hover:border-white border-b border-transparent cursor-pointer transition-all duration-300 ease-in-out'>Home</p>
    <p className='hover:border-white border-b border-transparent cursor-pointer transition-all duration-300 ease-in-out'>About</p>
    <p className='hover:border-white border-b border-transparent cursor-pointer transition-all duration-300 ease-in-out'>Contact</p>
</div>
        <div className="flex items md:hidden m-2">
            <button onClick={()=>setIsOpen(!isOpen)}>
                {isOpen? 

                <div className="w-8 h-8 flex items-center justify-center rounded-lg bg-gray-300/20">
                    <span className="material-symbols-outlined">close</span>
                </div>:
                  <div className="w-8 h-8 flex items-center justify-center rounded-lg bg-gray-300/20">
                    <span className="material-symbols-outlined">menu</span>
                </div> }
                
            </button>
        </div>
    </div>
        {/* mobile menu */}
        {isOpen ? 
         <div className="mobileMenu mt-4 px-6 text-white z-10">
             <p className='cursor-pointer py-3 px-4 border-b border-white/20 hover:border-white hover:pl-6 transition-all ease-in-out duration-200'>Home</p>
            <p className='cursor-pointer py-3 px-4 border-b border-white/20 hover:border-white hover:pl-6 transition-all ease-in-out duration-200'>About</p>
            <p className='cursor-pointer py-3 px-4 border-b border-white/20 hover:border-white hover:pl-6 transition-all ease-in-out duration-200'>Contact</p>
        </div>:
        <></>}
        </>
  )
}

export default Navbar