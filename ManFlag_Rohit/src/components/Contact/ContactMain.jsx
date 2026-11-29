import React from 'react'
import GridLines from '../Agence/GridLines'
import { ContactTag } from './ContactTag'
import Navone from '../Home/Nav/Navone'
import Footer from '../Home/Footer'

const ContactMain = () => {
  return (
    <div className='bg-white text-black w-full min-h-screen relative'>
        <Navone/>
        <GridLines/>
        <ContactTag/>
        <Footer/>
    </div>
  )
}

export default ContactMain