import React from 'react'
import { Outlet, ScrollRestoration } from 'react-router'
import Navbar from '../shared/Navbar'

export default function AuthLayouts() {
  return (
    <div className='bg-secondary h-full' >
        <ScrollRestoration />

       <div className="sticky top-0 z-20">
             <Navbar />
           </div>

        <main className="flex  w-11/12 mx-auto items-center lg:flex-row  justify-center  ">
            <Outlet/>
        </main>

    </div>
  )
}
