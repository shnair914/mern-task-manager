import React from 'react'
import { Link } from 'react-router-dom'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faHouse, faUser, faNoteSticky } from '@fortawesome/free-solid-svg-icons'
import  ticket  from '../images/work.png'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
 
const Public = () => {

  const navigate = useNavigate();
  const navLogin = () => {
    navigate('/login');
  }
  
  return (
    <div className=''>
      
      <div className='min-h-screen bg-linear-to-br from-blue-900 via-black to-indigo-950 grid
        grid-cols-1 place-items-center abolute'
       
      >
          <motion.div className='h-100 w-160 px-12 pt-12 rounded-lg bg-slate-600'
            initial={{opacity: 0, y: 20}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 1.3}}
          >
            <h1 className='text-white text-wrap text-4xl'>Welcome to the Sticky Note App!</h1>
            <p className='text-white text-wrap mt-6 text-xl'>You can use this app to register those who work
              for your company as a user. Each user has a designated role. The notes which are company tasks can then
              be assigned to each user. 
            </p>
            <div className='mt-8 flex justify-evenly'>
              <button className='bg-blue-400 rounded-md px-2 py-3 text-white w-110 mr-3 cursor-pointer relative
              z-50 hover:opacity-90' onClick={navLogin}>
                Login
              </button>
              
            </div>
          </motion.div>
      </div>
    </div>
  )
}

export default Public