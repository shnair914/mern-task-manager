import React from 'react'
import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import { NotebookText, StickyNote, Users, UserPlus, UserPen } from 'lucide-react'
import {motion} from 'framer-motion'
import useAuth from '../../hooks/useAuth';

const Welcome = () => {
    const date = new Date();
    const today = new Intl.DateTimeFormat('en-US', { dateStyle: 'full', timeStyle: 'long'}).format(date);
    const navigate = useNavigate();

    const {username, isManager, isAdmin } = useAuth(); 
    
    const viewNewTechNote = () => {
        navigate('/dash/notes')
    }
    const addNewTechNote = () => {
        navigate('/dash/notes/new')
    }
    const viewUserSetting = () => {
        navigate('/dash/users')
    }
    const addNewUser = () => {
        navigate('/dash/users/new')
    }

    const content = (

        <div className='relative'>
        
            <section className='grid grid-rows-6 place-items-center bg-emerald-700 w-200 mx-auto mt-7 p-3 h-135
                rounded-lg '>
                <p className='mt-5 text-3xl font-bold bg-linear-to-r from-green-400 to-green-300 text-transparent bg-clip-text'>
                    {today}</p>
                
                <motion.div className='relative flex items-center justify-content mt-10'
                    whileHover={{scale: 1.08}}
                    whileTap={{scale: 0.98}}
                  >
                     <NotebookText className='absolute left-7 text-green-400'/>
                     <button onClick={viewNewTechNote} className='bg-gray-800 bg-opacity-50 px-3 py-4 rounded-lg w-150
                     text-gray-400 hover:cursor-pointer'
        
                    >View StickyNotes</button>
                </motion.div>

                <motion.div className='relative flex items-center justify-content mt-10'
                    whileHover={{scale: 1.08}}
                    whileTap={{scale: 0.98}}
                  >
                     <StickyNote className='absolute left-7 text-green-400'/>
                     <button onClick={addNewTechNote} className='bg-gray-800 bg-opacity-50 px-3 py-4 rounded-lg w-150
                     text-gray-400 hover:cursor-pointer'
        
                    >Add a New StickyNote</button>
                </motion.div>

                { (isManager || isAdmin) &&
                    <motion.div className='relative flex items-center justify-content mt-10'
                        whileHover={{scale: 1.08}}
                        whileTap={{scale: 0.98}}
                    >
                        <Users className='absolute left-7 text-green-400'/>
                        <button onClick={viewUserSetting} className='bg-gray-800 bg-opacity-50 px-3 py-4 rounded-lg w-150
                        text-gray-400 hover:cursor-pointer'
            
                        >View User Settings</button>
                    </motion.div>
                }

                { (isManager || isAdmin) &&
                    <motion.div className='relative flex items-center justify-content mt-10'
                        whileHover={{scale: 1.08}}
                        whileTap={{scale: 0.98}}
                    >
                        <UserPlus className='absolute left-7 text-green-400'/>
                        <button onClick={addNewUser} className='bg-gray-800 bg-opacity-50 px-3 py-4 rounded-lg w-150
                        text-gray-400  hover:cursor-pointer'
            
                        >Add a New User</button>
                    </motion.div>
                } 
                
                
            </section>
        </div>
    )

  return content
}

export default Welcome