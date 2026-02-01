import React from 'react'
import { useEffect, useState } from 'react'
import { useUpdateUserMutation, useDeleteUserMutation } from './usersApiSlice'
import { useNavigate } from 'react-router-dom'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {faBackward, faSave, faTrashCan } from '@fortawesome/free-solid-svg-icons'
import { ROLES } from '../../config/roles'
import { User, Lock } from 'lucide-react'

const USER_REGEX = /^[A-z]{3,20}$/
const PWD_REGEX = /^[A-z0-9!@#$%]{4,12}$/

const EditUserForm = ({ user }) => {

    const [updateUser, {
        isLoading,
        isSuccess,
        error,
        isError
    }] = useUpdateUserMutation();

    const [deleteUser, {
        isSuccess: isDelSuccess,
        isError: isDelError,
        error: delerror
    }] = useDeleteUserMutation();

    const navigate = useNavigate();

    const [username, setUsername] = useState(user.username);
    const [validUsername, setValidUsername] = useState(false);
    const [password, setPassword] = useState('');
    const [validPassword, setValidPassword] = useState(false);
    const [roles, setRoles] = useState(user.roles);
    const [active, setActive] = useState(user.active);

    useEffect(() => {
        setValidUsername(USER_REGEX.test(username))
    }, [username])

    useEffect(() => {
        setValidPassword(PWD_REGEX.test(password))
    }, [password])


    useEffect(() => {
        if(isSuccess || isDelSuccess){
            setUsername('')
            setPassword('')
            setRoles([])
            navigate('/dash/users')
        }
    }, [isSuccess, isDelSuccess, navigate])


    const onUsernameChanged = e => setUsername(e.target.value)
    const onPasswordChanged = e => setPassword(e.target.value)

    const onRolesChanged = e =>{
        const values = Array.from(
            e.target.selectedOptions,
            (option) => option.value
        )
        setRoles(values)
    }

    const onActiveChange = () => setActive(prev => !prev)

    const onGoBack = () => {
        navigate('/dash/users');
    }

    const onSaveUserClicked = async () => {
        if(password){
            await updateUser({ id: user.id, username, password, roles, active})
        } else{
            await updateUser({id: user.id, username, roles, active})
        }

    }

    const onDeleteUserClicked = async () => {
        await deleteUser({ id: user.id })
    }


    const options = Object.values(ROLES).map(role => {
        return (
            <option
                key={role}
                value={role}
            >
                {role}
            </option>
        )
    })

    let canSave
    if(password){
        canSave = [roles.length, validUsername, validPassword].every(Boolean) && !isLoading
    } else {
        canSave = [roles.length, validUsername].every(Boolean) && !isLoading
    }

    const errClass = (isError || isDelError) ? ' ': ' '
    const validUserClass = !validUsername ? '' : ''
    const validPwdClass = !validPassword ? '' : ''
    const validRolesClass = !Boolean(roles.length) ? '': ''

    const errContent = (error?.data?.message || delerror?.data?.message) ?? ""

    const content = (
        <> 
            <p className='text-red-400 text-center mt-1'>{errContent}</p>

            <form action="" className='relative p-6 flex flex-col justify-between rounded-lg bg-emerald-700 mx-auto 
                w-1/2 h-135 mt-6' onSubmit={e => e.preventDefault()}>
                <div className='flex justify-between items-center gap-6'>
                    <h2  className='text-3xl font-bold '>Edit User</h2>
                    <div>
                        <button
                            className='text-3xl font-bold'
                            title='Save'
                            onClick={onGoBack}
                            disabled={!canSave}
                        >
                            Back
                            <FontAwesomeIcon icon={faBackward} className='hover:text-blue-300 hover:cursor-pointer'/>
                        </button>
                        <button
                            className='ml-6 text-3xl font-bold'
                            title='Save'
                            onClick={onSaveUserClicked}
                            disabled={!canSave}
                        >
                            Save
                            <FontAwesomeIcon icon={faSave} className='hover:text-blue-300 hover:cursor-pointer'/>
                        </button>
                        <button
                            className=' ml-6 text-3xl font-bold'
                            title='Delete'
                            onClick={onDeleteUserClicked}
                        >
                            Delete
                            <FontAwesomeIcon icon={faTrashCan} className='hover:text-blue-300 hover:cursor-pointer'/>
                        </button>
                    </div>
                </div>
                  <User className='top-19 left-5 relative z-100 text-gray-400'/>
                <label htmlFor="username" className='text-xl mb-3'>
                    Username: <span>[3-20 letters]</span>
                </label>
                <input 
                    type="text"
                    className='pl-15 z-50 rounded-lg bg-gray-700 px-3 py-4 outline-none w-3/4 
                        focus:border-green-600 focus:ring-2 focus:ring-green-500 
                        transition-duration-200'
                    name='username'
                    placeholder='username'
                    value={username}
                    autoComplete='off'
                    onChange={onUsernameChanged} 
                />
                <Lock className='top-19 left-5 relative z-100 text-gray-400'/>
                <label className="text-xl mb-3" htmlFor="password">
                    Password: <span>[ empty = no change]</span>
                    <input 
                        className='pl-15 mt-3 rounded-lg px-3 py-4 bg-gray-700 z-50 w-3/4 outline-none
                        focus:border-green-600 focus:ring-2 focus:ring-green-500 transition-duration-200'
                        placeholder='********************'
                        type="password"
                        name='password'
                        id='password'
                        value={password}
                        onChange={onPasswordChanged} 
                    />
                </label>

                <label htmlFor="user-active" className='text-xl w-1/8'>
                    ACTIVE:
                    <input 
                        onChange={onActiveChange}
                        className='ml-2'
                        id='user-active'
                        type='checkbox'
                        checked={active} 
                    />
                </label>

                <label htmlFor="roles" className='text-xl my-3'>
                    ASSIGNED ROLES:
                </label>
                <select 
                    name="roles" 
                    id="roles"
                    className='p-6 bg-gray-700 rounded-lg w-4/5
                        focus:border-green-600 focus:ring-2 focus:ring-green-500 transition-duration-200 outline-none
                        no-scrollbar appearance-none focus:outline-none focus:bg-none'
                    multiple={true}
                    size='3'
                    value={roles}
                    onChange={onRolesChanged}
                >
                    {options}
                </select>
            </form>
        </>
    )

  return content
}
export default EditUserForm