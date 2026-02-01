import React from 'react'
import { useState, useEffect } from 'react'
import { useAddNewUserMutation } from './usersApiSlice'
import { useNavigate } from 'react-router-dom'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faSave } from '@fortawesome/free-solid-svg-icons'
import { ROLES } from '../../config/roles'
import { User, Lock } from 'lucide-react'; 

const USER_REGEX = /^[A-z]{3,20}$/
const PWD_REGEX = /^[A-z0-9!@#$%]/

const NewUserForm = () => {

    const [addNewUser, {
        isLoading,
        isSuccess,
        isError,
        error
    }] = useAddNewUserMutation();

    const navigate = useNavigate();

    const [username, setUsername] = useState('');
    const [validUsername, setValidUsername] = useState(false);
    const [password, setPassword] = useState('');
    const [validPassword, setValidPassword] = useState(false);
    const [roles, setRoles] = useState(["Employee"]);

    useEffect( () => {
        setValidUsername(USER_REGEX.test(username));
    }, [username]);

    useEffect( () => {
        setValidPassword(PWD_REGEX.test(password))
    }, [password])
    
    useEffect( () => {
        if (isSuccess){
            setUsername('');
            setPassword('');
            setRoles([]);
            navigate('/dash/users')
        }
    }, [isSuccess, navigate]);

    const onUsernameChanged = e => setUsername(e.target.value);
    const onPasswordChanged = e => setPassword(e.target.value);

    const onRolesChanged = e => {
        const values = Array.from(
            e.target.selectedOptions,
            (option) => option.value
        )
        setRoles(values)
    }

    const canSave = [roles.length, validUsername, validPassword].every(Boolean) && !isLoading

    const onSaveUserClicked = async (e) => {
        e.preventDefault();
        if(canSave){
            await addNewUser({ username, password, roles });
        }
    }

    const options = Object.values(ROLES).map( role => {
        return (
            <option className="appearance: base-select"
                key={role}
                value={role}
            >{role}</option>
          
        )
    })

    const validUserClass = !validUsername ? 'form__input--incomplete': ''   

    const content = (
        <>
            <p className='text-red-400 text-center mt-1'>{error?.data?.message}</p>

            <form className='relative p-6 flex flex-col justify-between rounded-lg bg-emerald-700 mx-auto w-1/2 h-120 mt-6' 
            onSubmit={onSaveUserClicked}>
                <div className='flex justify-between items-center gap-6'>
                    <h2 className='text-3xl font-bold '>New User</h2>
                    <div className='form__action-buttons'>
                        <button
                            className='text-3xl font-bold '
                            title='Save'
                            disabled={!canSave}
                        >
                           Save <FontAwesomeIcon icon={faSave} className='hover:text-blue-300 hover:cursor-pointer'/>
                        </button>
                    </div>
                </div>
                <User className='top-19 left-5 relative z-100 text-gray-400'/>
                <label htmlFor="username" className='text-xl mb-3'>
                    Username: <span className=''>[3-20 letters]</span>
                </label>
                <input 
                    className={`pl-15 z-50 rounded-lg bg-gray-700 px-3 py-4 outline-none w-3/4 
                        focus:border-green-600 focus:ring-2 focus:ring-green-500 ${validUserClass}
                        transition-duration-200`}
                    type="text" 
                    name="username"
                    id="username"
                    autoComplete="off"
                    placeholder='username'
                    value={username}
                    onChange={onUsernameChanged}    
                />
                <Lock className='top-19 left-5 relative z-100 text-gray-400'/>
                <label className="text-xl mb-3" htmlFor="password">
                    Password: <span className=''>[4-12 chars incl. !@#$%]</span>
                </label>
                <input 
                    className='pl-15 rounded-lg px-3 py-4 bg-gray-700 z-50 w-3/4 outline-none
                    focus:border-green-600 focus:ring-2 focus:ring-green-500 transition-duration-200'
                    placeholder='********************'
                    type="password"
                    name="password"
                    id="password"
                    value={password}
                    onChange={onPasswordChanged}
                />
                {/* <div className=''> */}
                    <label htmlFor="roles" className='text-xl my-3'>
                        ASSIGNED ROLES:
                    </label>
                
                    <select 
                        name="roles" 
                        id="roles"
                        className='p-6 bg-gray-700 rounded-lg w-4/5
                        focus:border-green-600 focus:ring-2 focus:ring-green-500 transition-duration-200 outline-none
                        no-scrollbar appearance-none focus:outline-none focus:bg-none '
                        multiple={true}
                        size="3"
                        value={roles}
                        onChange={onRolesChanged}
                    >
                        {options}
                    </select>
                {/* </div> */}
               
            </form>
        
        </>
    )


  return content
}

export default NewUserForm