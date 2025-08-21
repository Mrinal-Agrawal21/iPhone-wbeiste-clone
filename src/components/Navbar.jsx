import React from 'react'
import {appleImg, bagImg, searchImg} from '../utils'
import { navLists } from '../constants'
const Navbar = () => {
  return ( 
    <header className='w-full py-5 sm:px-10 px-5 flex justify-center items-center' >
        <nav className='flex w-full justify-between max-w-[1120px]'>
            <img src={appleImg} alt="Apple logo" width={14} height={18} />

            <div className='flex gap-5 justify-center max-sm:hidden'>
                {navLists.map((item, index) => (
                    <a key={index} className='text-gray-600 hover:text-white cursor-pointer text-sm px-5 transition-all'>{item}</a>
                ))}
            </div>
            <div className='flex items-baseline gap-7 max-sm:justify-end max-sm:flex-1'>
                <img src={searchImg} alt="Search" width={18} height={18} />
                <img src={bagImg} alt="Bag" width={18} height={18} />
            </div>
        </nav>
    </header>
  )
}

export default Navbar