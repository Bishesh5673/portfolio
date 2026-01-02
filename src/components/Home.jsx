import React from 'react'

function Home() {
  return (
    <div className='p-30 '>
      <div className='text-white   w-[300px] h-70'>
        <p className='mb-3 text-3xl'>Hello There,</p>
        <h1 className='text-5xl mb-3'>I,m <span className='text-green-500 underline italic'>Bishesh</span></h1>
        <h1 className='text-4xl mb-3'>MERN Developer</h1>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Aut, eius.</p>
      </div>
      <div className='text-white'>
        <button className='bg-green-500 rounded-4xl h-12 w-36 mr-3'>View my Portfolio</button>
        <button className='bg-white border-2 border-green-500 rounded-4xl h-12 w-36 text-green-800'>Hire me</button>
      </div>
    </div>
  )
}

export default Home
