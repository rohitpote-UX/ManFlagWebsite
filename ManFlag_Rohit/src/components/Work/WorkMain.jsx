import React from 'react'
import WorkTag from './WorkTag'
import Navone from '../Home/Nav/Navone'
import GridLines from '../Agence/GridLines'
import Footer from '../Home/Footer'

const WorkMain = () => {
  return (
    <div className='bg-black text-white w-full min-h-screen relative'>
        <Navone/>
        <GridLines/>
       <div className="pt-20 md:pt-24">
         <WorkTag/>
       </div>
       <Footer/>
    </div>
  )
}

export default WorkMain