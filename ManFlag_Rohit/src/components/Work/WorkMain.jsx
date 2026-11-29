import React from 'react'
import WorkTag from './WorkTag'
import Navone from '../Home/Nav/Navone'
import GridLines from '../Agence/GridLines'
import Workcards from './Workcards'

const WorkMain = () => {
  return (
    <div className=' bg-b w-full  '>
        <Navone/>
        <GridLines/>
       <div className="mt-16">
         <WorkTag/>
        
       </div>
    </div>
  )
}

export default WorkMain