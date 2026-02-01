import React from 'react';
import { useRef, useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import usePersist from '../../hooks/usePersist';
import { useDispatch } from 'react-redux';
import { setCredentials } from './authSlice';
import { useLoginMutation } from './authApiSlice';
import { motion } from 'framer-motion';
import { HomeIcon, User, Lock } from 'lucide-react'; 

const Login = () => {
  const userRef = useRef();
  const errRef = useRef();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [errMsg, setErrMsg] = useState('');
  const [persist, setPersist] = usePersist();

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [login, { isLoading }] = useLoginMutation();

  const errClass = errMsg ? "errmsg" : "offscreen";


  useEffect(() => {
    setErrMsg('');
  }, [username, password])

  const handleUserChange = e => setUsername(e.target.value);
  const handlePasswordChange = e => setPassword(e.target.value);
  const handleToggle = () => setPersist((prev) => !prev);
  const canSave = [username, password].every(Boolean) && !isLoading;

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
        const { accessToken } = await login({ username, password}).unwrap();
        dispatch(setCredentials({accessToken}));
        setUsername('');
        setPassword('');
        navigate('/dash');
    } catch (error) {
      if(!error.status){
        setErrMsg('No Server Response');
      }else if(error.status === 400){
        setErrMsg('Missing Username or Password');
      }else if(error.status === 401){
        setErrMsg('Unauthorized');
      }else {
        setErrMsg(error.data?.message);
      }
      if(errRef.current){
         errRef.current.focus();
      }
      console.log(error);
    }
  }

  if(isLoading) return <p>Loading...</p>

  const content = (
    <section className='min-h-screen flex justify-center items-center'
      
    >
      <motion.main className='h-120 w-140 bg-emerald-900 p-6 rounded-lg'
          initial={{opacity: 0, y: 20}}
          animate={{opacity: 1, y: 0}}
          transition={{duration: 1.3}}
      >
        <header className='p-4'>
          <h1 className='text-4xl font-bold mb-5 text-center bg-linear-to-r from-green-500 to-emerald-400 text-transparent
            bg-clip-text'>Welcome Back</h1>
            <p  className='text-red-400 text-center '>{errMsg}</p>
        </header>
        <form action="" onSubmit={handleSubmit} className='flex flex-col relative' >

          <div className='flex justify-center relative'>
            <div>
                <User className='absolute top-7 left-17 text-green-300'/>
            </div>
            <input
              className='mx-auto mt-4 w-[390px] pl-10 pr-3 py-3 bg-gray-800 bg-opacity-50 rounded-lg border border-gray-600
              focus:border-green-600 focus:ring-2 focus:ring-green-500 text-white placeholder-gray-400 transition
              duration-200 border-none shadow-2xl' 
              type="text"
              id="username"
              ref={userRef}
              value={username}
              onChange={handleUserChange}
              required
              placeholder='Username'
            />
          </div>

          <div className='flex justify-center relative'>
              <div className='absolute left-17 top-10 text-green-300'>
                  <Lock/>
              </div>
              <input 
                type="password"
                id='password'
                className='mx-auto mt-7 w-[390px] pl-10 pr-3 py-3 bg-gray-800 bg-opacity-50 rounded-lg border border-gray-600
                focus:border-green-600 focus:ring-2 focus:ring-green-500 text-white placeholder-gray-400 transition
                duration-200 border-none shadow-2xl'
                value={password}
                onChange={handlePasswordChange}
                required
                placeholder='Password'
              />
          </div>
       

          <motion.button className='bg-green-400 px-3 py-4 mt-5 w-[400px] text-white mx-auto
          from-green-600 to-emerald-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-600 shadow-md font-bold
            focus:ring-offset-2 transition duration-200 hover:to-emerald-600 hover:from-green-600 hover:cursor-pointer 
            relative z-50'
            whileHover={{scale: 1.08}}
            whileTap={{scale: 0.98}}
            >Sign in</motion.button>
          <div className='mx-auto flex items-center mt-7 relative'>
            <input 
              type="checkbox"
              id='persist'
              onChange={handleToggle}
              checked={persist}
              className='w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded
                      focus:ring-blue-500 accent-blue-600 relative z-50'
            />
            <label htmlFor="persist" className='ml-3 text-sm text-gray-400 font-medium mb-0.5'>
              Trust This Device
            </label>
          </div>
          
        </form>
        

         <div className='px-3 py-4  bg-opacity-50 flex justify-center'>
                  <p className='text-sm text-gray-400'>
                      Don't have an account?{""}
                      <Link to={''} className='text-green-300 hover:underline ml-3 '>
                      Sign Up</Link>
                  </p>
        </div>

      <div className='flex items-center gap-2'>
         <HomeIcon className='text-green-300'/>
        <Link to='/' className='bg-linear-to-r from-green-400 to-green-200 text-transparent bg-clip-text'>Back to Home</Link>
      </div>
       

      </motion.main>
     
     

    </section>
  )

  return content

}

export default Login