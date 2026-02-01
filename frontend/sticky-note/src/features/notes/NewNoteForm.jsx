import React from 'react'
import { useEffect, useState } from 'react'
import { useAddNewNoteMutation } from './notesApiSlice'
import { useNavigate } from 'react-router-dom'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faSave } from '@fortawesome/free-solid-svg-icons'
import { StickyNote, TableOfContents } from 'lucide-react'; 


const NewNoteForm = ({users}) => {

    const [addNewNote, {
        isLoading,
        isSuccess,
        isError,
        error
    }] = useAddNewNoteMutation();

    const [userId, setUserId] = useState(users[0].id);
    const [title, setTitle] = useState('');
    const [text, setText] = useState('');

    const navigate = useNavigate();

     useEffect( ()=> {
        if(isSuccess){
            setUserId('');
            setTitle('');
            setText('');
            navigate('/dash/notes')
        }
    }, [isSuccess, navigate])

    const onChangeTitle = e => setTitle(e.target.value);
    const onChangeUser = e => setUserId(e.target.value);
    const onChangeText = e => setText(e.target.value);

    const canSave = [userId, title, text].every(Boolean) && !isLoading;

    const onSaveNoteClicked = async(e) => {
        e.preventDefault();
        if(canSave){
            await addNewNote({user: userId, title, text});
        }
    }
    
    const options = users.map( user => {
        return(
            <option
                key={user.id}
                value={user.id}
            >
                {user.username}
            </option>
        )
    })

    const content = (
        <>
            <p className='text-red-400 text-center mt-1'>{error?.data?.message}</p>
            <form onSubmit={onSaveNoteClicked} className='relative p-6 flex flex-col justify-between rounded-lg
             bg-emerald-700 mx-auto w-1/2 h-120 mt-6'>
                <div className=''>
                    <div className='flex justify-between items-center gap-6'>
                        <h2 className='text-3xl font-bold'>New Note</h2>
                        <button
                        className='text-3xl font-bold'
                        title='Save'
                        disabled={!canSave}
                        >
                           Save <FontAwesomeIcon icon={faSave} className='hover:cursor-pointer hover:text-blue-300'/>
                        </button>
                    </div>
                </div>
                <StickyNote className='top-21 left-5 relative z-100 text-gray-400'/>
                <label htmlFor="title" className='text-xl mb-3'>
                    Title:
                </label>
                <input 
                    type="text"
                    id='title'
                    name='title'
                    onChange={onChangeTitle}
                    value={title}
                    autoComplete='off'
                    className='pl-15 z-50 rounded-lg bg-gray-700 px-3 py-4 outline-none w-3/4 
                        focus:border-green-600 focus:ring-2 focus:ring-green-500 
                        transition-duration-200'
                />
                <TableOfContents className='top-24 left-5 relative z-100 text-gray-400'/>
                <label htmlFor="text" className='text-xl mb-3'>
                    Text:
                </label>

                <textarea 
                    name="text" 
                    id="text" 
                    className='pl-15 z-50 rounded-lg bg-gray-700 px-3 py-4 outline-none w-3/4 
                        focus:border-green-600 focus:ring-2 focus:ring-green-500 
                        transition-duration-200'
                    onChange={onChangeText}
                    value={text}

                />

                <label htmlFor="username" className='text-xl my-3'>
                    Assigned to:
                </label>

                <select 
                    name="username" 
                    id="username"
                    className='p-6 bg-gray-700 rounded-lg w-4/5
                        focus:border-green-600 focus:ring-2 focus:ring-green-500 transition-duration-200 outline-none
                        appearance-none '
                    value={userId}
                    onChange={onChangeUser}
                >
                    {options}
                </select>

            </form>
        </>
    )

  return content;
}

export default NewNoteForm