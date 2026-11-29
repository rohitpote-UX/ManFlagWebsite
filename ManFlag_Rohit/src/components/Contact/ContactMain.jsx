import React from 'react'
import GridLines from '../Agence/GridLines'
import { ContactTag } from './ContactTag'
import Navone from '../Home/Nav/Navone'

const ContactMain = () => {
  return (
    <div className='bg-white/20 w-full h-screen'>
        <Navone/>
        <GridLines/>
        <ContactTag/>
    </div>
  )
}

export default ContactMain