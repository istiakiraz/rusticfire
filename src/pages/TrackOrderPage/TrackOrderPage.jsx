import React from 'react'
import Breadcrumb from '../../components/common/Breadcrumb'
import TrackOrder from '../../components/TrackOrderComponents/TrackOrder'

export default function TrackOrderPage() {
  return (
    <section className='2xl:w-9/12 w-11/12 mx-auto py-8 md:py-12'>
        <Breadcrumb/>
        <div className='py-10'>
         <TrackOrder/>
        </div>

    </section>
  )
}
