import React from 'react'

const Carousel = () => {
  return (
    <div className="w-full overflow-hidden bg-black py-8">
      <div className="flex animate-scroll">
        {/* First set of logos */}
        <div className="flex items-center gap-x-16 px-8 min-w-max">
          <img src="./logo.png" alt="Logo 1" className="h-12 md:h-15 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300" />
          <img src="./logo.png" alt="Logo 2" className="h-12 md:h-15 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300" />
          <img src="./logo.png" alt="Logo 3" className="h-12 md:h-15 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300" />
          <img src="./logo.png" alt="Logo 4" className="h-12 md:h-15 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300" />
          <img src="./logo.png" alt="Logo 5" className="h-12 md:h-15 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300" />
          <img src="./logo.png" alt="Logo 6" className="h-12 md:h-15 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300" />
        </div>
        {/* Duplicate set for seamless loop */}
        <div className="flex items-center gap-x-16 px-8 min-w-max">
          <img src="./logo.png" alt="Logo 1" className="h-12 md:h-15 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300" />
          <img src="./logo.png" alt="Logo 2" className="h-12 md:h-15 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300" />
          <img src="./logo.png" alt="Logo 3" className="h-12 md:h-15 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300" />
          <img src="./logo.png" alt="Logo 4" className="h-12 md:h-15 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300" />
          <img src="./logo.png" alt="Logo 5" className="h-12 md:h-15 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300" />
          <img src="./logo.png" alt="Logo 6" className="h-12 md:h-15 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300" />
        </div>
      </div>
    </div>
  )
}

export default Carousel