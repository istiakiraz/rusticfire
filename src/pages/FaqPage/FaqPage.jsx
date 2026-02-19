import React from 'react'
import Breadcrumb from '../../components/common/Breadcrumb'
import Faq from '../../components/FaqPageComponents/Faq'

export default function FaqPage() {
  return (
   <section className='2xl:w-9/12 mx-auto w-11/12 py-8 md:py-12 ' >
    <Breadcrumb/>

     <div className="py-10">
        <header className="flex items-center flex-col mb-8 md:mb-10">
          <h1 className="md:text-5xl text-center text-3xl md:pb-3 border-b-4 w-fit border-primary font-bold">
            Frequently Asked Questions (FAQ)
          </h1>
        </header>

        <Faq/>
        </div>

   </section>
  )
}
