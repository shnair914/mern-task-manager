import React from 'react'
import { Outlet } from 'react-router-dom'
import DashHeader from './DashHeader'
import DashFooter from './DashFooter'
import { motion } from 'framer-motion'

const DashLayout = () => {
  return (
    <div className='min-h-screen text-white'>
      <motion.div
        initial={{opacity: 0, y: 20}}
        animate={{opacity: 1, y: 0}}
        transition={{duration: 1.3}}
      >
        <DashHeader/>
        <div className='dash-container '>
            <Outlet/>
        </div>
        <DashFooter/>
      </motion.div>
     
    </div>
  )
}

export default DashLayout