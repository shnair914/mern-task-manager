import React from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { 
  faFileCirclePlus,
  faFilePen,
  faUserGear,
  faUserPlus,
  faRightFromBracket 
} from '@fortawesome/free-solid-svg-icons'
import { useSendLogoutMutation } from '../features/auth/authApiSlice'
import useAuth from '../hooks/useAuth'

const DASH_REGEX = /^\/dash(\/)?$/
const NOTES_REGEX = /^\/dash\/notes(\/)?$/
const USERS_REGEX = /^\/dash\/users(\/)?$/


const DashHeader = () => {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const { isAdmin, isManager } = useAuth();

  const [sendLogout,{
    isLoading,
    isSuccess,
    isError,
    error
  }]  = useSendLogoutMutation();
 
  useEffect(() => {
    if(isSuccess) navigate('/')
  },[isSuccess, navigate])

  const onLogoutClicked = () => {
    sendLogout().unwrap();
    navigate('/login');
  }

  const onNewNoteClicked = () => navigate('/dash/notes/new');
  const onNewUserClicked = () => navigate('/dash/users/new');
  const onNotesClicked = () => navigate('/dash/notes');
  const onUserClicked = () => navigate('/dash/users');

  if(isLoading) return <p>Logging Out.. </p>
  if(isError) return <p>Error: {error.data?.message}</p>

  let dashClass = null;
  if(!DASH_REGEX.test(pathname) && !NOTES_REGEX.test(pathname) && !USERS_REGEX.test(pathname)){
    dashClass = 'default';
  }

  let newNoteButton = null;
  if(NOTES_REGEX.test(pathname)){
    newNoteButton = (
        <button
          title='New Note'
          onClick={onNewNoteClicked}
        >
          <FontAwesomeIcon icon={faFileCirclePlus}/>
        </button>
    )
  }

  let newUserButton = null;
  if(USERS_REGEX.test(pathname)){
    newUserButton = (
      <button
        title='New User'
        onClick={onNewUserClicked}
      >
        <FontAwesomeIcon icon={faUserPlus}/>
      </button>
    )
  }

  let userButton = null;
  if(isManager || isAdmin){
     if(USERS_REGEX.test(pathname) && pathname.includes('/dash')){
      userButton = (
        <button
          className=''
          title='Users'
          onClick={onUserClicked}
        >
          <FontAwesomeIcon icon={faUserGear}/>
        </button>
      )
    }
  }

  let notesButton = null;
  if(!NOTES_REGEX.test(pathname) && pathname.includes('/dash')){
    notesButton = (
      <button
        className=''
        title='Notes'
        onClick={onNotesClicked}
      >
        <FontAwesomeIcon icon={faFilePen}/>
      </button>
    )
  }


  const logoutButton = 
                      <button
                        className='hover:cursor-pointer hover:text-blue-400'
                        title='Logout'
                        onClick={onLogoutClicked}
                      >
                        <FontAwesomeIcon icon={faRightFromBracket}/>
                      </button>

  return (
    <div className='flex justify-evenly items-center bg-gray-700 rounded-lg p-3 w-120 mx-auto
    text-2xl font-bold '>
        <Link to="/dash" className=''>
            <h1 className='dash-header_title text-gray-400 hover:underline'>StickyNotes</h1>
        </Link>
        <nav>
        {logoutButton}
        </nav>
    </div>
  )
}

export default DashHeader