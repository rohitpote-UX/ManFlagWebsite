import React from 'react'
import ContactForm from './ContactForm'

export const ContactTag = () => {
    return (
        <div className='w-full max-w-[1440px] mx-auto px-6 md:px-12 lg:px-16 pt-28 md:pt-36 pb-20'>
            <div className="flex flex-col md:flex-row md:items-end justify-between w-full gap-6 mb-12">

                <h1 className="text-[12vw] md:text-[7vw] text-black font-[t] leading-[0.92] tracking-tight">
                    Get In{" "}
                    <span className="text-red-600">Touch Now</span>
                </h1>

                <p className="uppercase text-xs md:text-sm tracking-[0.25em] text-black/60 max-w-[260px] md:text-right leading-relaxed">
                    Start your transformation journey today
                </p>

            </div>
            <ContactForm/>
        </div>
    )
}
