import React from 'react'
import { useUpdateNoteMutation, useDeleteNoteMutation } from './notesApiSlice'
import { useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSave, faTrashCan, faBackward } from '@fortawesome/free-solid-svg-icons';
import { StickyNote, TableOfContents } from 'lucide-react';
import useAuth from '../../hooks/useAuth'; 

const EditNoteForm = ({note, users}) => {
    const { isManager, isAdmin } = useAuth(); 

    const [updateNewNote,{
        isLoading,
        isSuccess,
        isError,
        error,
    }] = useUpdateNoteMutation();

    const [deleteNote,{
      isSuccess: isDeleteSuccess,
      isError: isDeleteError,
      error: deleteError
    }] = useDeleteNoteMutation();

    const navigate = useNavigate();

    const [title, setTitle] = useState(note.title);
    const [text, setText] = useState(note.text);
    const [completed, setCompleted] = useState(note.completed);
    const [userId, setUserId] = useState(note.user);

    useEffect(()=> {
      if(isSuccess || isDeleteSuccess){
        setTitle('');
        setText('');
        setUserId('');
        navigate('/dash/notes')
      }
    }, [isSuccess, isDeleteSuccess, navigate])

    const onTitleChange = e => setTitle(e.target.value);
    const onTextChange = e => setText(e.target.value);
    const onCompletedChange = e => setCompleted((prev) => !prev);
    const onUserIdChange = e => setUserId(e.target.value);

    const canSave = [title, text, userId].every(Boolean) && !isLoading;
    
    const onGoBack = () => {
        navigate('/dash/notes');
    }

    const onSaveNoteClick = async() =>{
        if(canSave){
          await updateNewNote({ id: note.id, user: userId, title, text, completed })
        }
    }

    const onDeleteNoteClicked = async () => {
      await deleteNote({ id: note.id })
    }

    const created = new Date(note.createdAt).toLocaleString('en-US', { day: 'numeric', month: 'long', year: 'numeric', hour: 'numeric', minute: 'numeric', second: 'numeric' })
    const updated = new Date(note.updatedAt).toLocaleString('en-US', { day: 'numeric', month: 'long', year: 'numeric', hour: 'numeric', minute: 'numeric', second: 'numeric' })

    let deleteButton = null;
    if(isManager || isAdmin ){
        deleteButton = ( 
            <button
                className="text-3xl font-bold"
                title="Delete"
                onClick={onDeleteNoteClicked}
            >   
                Trash
                <FontAwesomeIcon icon={faTrashCan} className='hover:text-blue-300 hover:cursor-pointer'/>
            </button>)
    }

    const options = users.map( (user) => {
      return(
        <option
          key={user.id}
          value={user.id}
        >
          {user.username}
        </option>
      )
    })

    const errContent = (error?.data?.message || error?.data?.message) ?? ""

 const content = (
        <>
            <p className='text-red-400 text-center mt-1'>{errContent}</p>
            <form className="relative p-6 flex flex-col justify-between rounded-lg
             bg-emerald-700 mx-auto w-1/2 h-150 mt-6" onSubmit={e => e.preventDefault()}>
                <div className="flex justify-between items-center gap-6">
                    
                    <h2 className='text-3xl font-bold'>Edit Note #{note.ticket}</h2>
                    <div className="">
                         <button
                            className='text-3xl font-bold'
                            title='Save'
                            onClick={onGoBack}
                            disabled={!canSave}
                        >
                            Back
                            <FontAwesomeIcon icon={faBackward} className='hover:text-blue-300 hover:cursor-pointer mr-6'/>
                        </button>
                        <button
                            className="text-3xl font-bold"
                            title="Save"
                            onClick={onSaveNoteClick}
                            disabled={!canSave}
                        >   
                            Save
                            <FontAwesomeIcon icon={faSave} className='hover:text-blue-300 hover:cursor-pointer mr-6'/>
                        </button>
                       
                        {deleteButton}
                  
                    </div>
                </div>
                <StickyNote className='top-21 left-3 relative z-100 text-gray-400 size-10'/>
                <label className='text-xl my-2' htmlFor="note-title">
                    Title:</label>
                <input
                    className='pl-15 z-50 rounded-lg bg-gray-700 px-3 py-4 outline-none w-3/4 
                        focus:border-green-600 focus:ring-2 focus:ring-green-500 
                        transition-duration-200'
                    id="note-title"
                    name="title"
                    type="text"
                    autoComplete="off"
                    value={title}
                    onChange={onTitleChange}
                />
                <TableOfContents className='top-21 left-3 relative z-100 text-gray-400 size-10'/>
                <label className="text-xl my-2" htmlFor="note-text">
                    Text:</label>
                <textarea
                    className='pl-15 z-50 rounded-lg bg-gray-700 px-3 py-4 outline-none w-3/4 
                        focus:border-green-600 focus:ring-2 focus:ring-green-500 
                        transition-duration-200 mb-3'
                    id="note-text"
                    name="text"
                    value={text}
                    onChange={onTextChange}
                />
                <div className="form__row">
                    <div className="flex flex-col">
                        <label className="text-xl " htmlFor="note-completed">
                            WORK COMPLETE:
                            <input
                                className="form__checkbox"
                                id="note-completed"
                                name="completed"
                                type="checkbox"
                                checked={completed}
                                onChange={onCompletedChange}
                            />
                        </label>

                        <label className="text-xl my-1" htmlFor="note-username">
                            ASSIGNED TO:</label>
                        <select
                            id="note-username"
                            name="username"
                            className="p-6 bg-gray-700 rounded-lg w-4/5
                        focus:border-green-600 focus:ring-2 focus:ring-green-500 transition-duration-200 outline-none
                        appearance-none"
                            value={userId}
                            onChange={onUserIdChange}
                        >
                            {options}
                        </select>
                    </div>
                    <div className="form__divider">
                        <p className="my-2 text-xl">Created:<br />{created}</p>
                        <p className="mt-2 text-xl">Updated:<br />{updated}</p>
                    </div>
                </div>
            </form>
        </>
    )

    return content
}

export default EditNoteForm