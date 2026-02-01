import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faHouse } from '@fortawesome/free-solid-svg-icons'
import { useNavigate, useLocation } from 'react-router-dom'
import useAuth from '../hooks/useAuth'

const DashFooter = () => {

  const {username, status } = useAuth();

  const navigate = useNavigate();
  const { pathname} = useLocation();

  const onGoHomeClicked = () => {
    navigate('/dash');
  }

  let goHomeButton = null;
  if(pathname !== '/dash'){
    goHomeButton = 
    <div className='relative text-2xl font-bold'>
      Home
      <button
        className='ml-5 text-2xl font-bold z-50 hover:cursor-pointer'
        title='Home'
        onClick={onGoHomeClicked}
      >
         <FontAwesomeIcon icon={faHouse} className='hover:text-blue-300'/>
      </button>
    </div>
  }

  return (
    <div className='mt-30 flex justify-evenly px-2 items-center'>
        {goHomeButton}
        <p className='bg-linear-to-r from-green-400 to-green-200 text-transparent bg-clip-text
        inline-block text-2xl font-bold'>Current User: {username}</p>
        <p className='bg-linear-to-r from-green-400 to-green-200 text-transparent bg-clip-text
          text-2xl font-bold inline-block'>Current State: {status}</p>
    </div>
  )
}

export default DashFooter