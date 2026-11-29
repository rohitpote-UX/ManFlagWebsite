import React from 'react'
import ContactForm from './ContactForm'

export const ContactTag = () => {
    return (
        <div className='w-full p-4 mt-20'>
            <div className="flex items-end justify-between w-full">

                <h1 className="text-[8vw] text-black font-[t] leading-[0.9] tracking-tight ml-5">
                    Get In 
                    <span className="text-red-600">Touch Now</span>
                </h1>

                <p className="uppercase text-sm tracking-[0.3em] text-black/60 max-w-[220px] text-right">
                    Start your transformation journey today
                </p>

            </div>
            <ContactForm/>
        </div>
    )
}
