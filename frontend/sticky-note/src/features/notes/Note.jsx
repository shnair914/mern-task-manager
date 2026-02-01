import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faPenToSquare } from '@fortawesome/free-solid-svg-icons'
import { useNavigate } from 'react-router-dom'
import { useGetNotesQuery } from './notesApiSlice'

const Note = ({ noteId }) => {
    
    const { note } = useGetNotesQuery('notesList', {
        selectFromResult: ({ data }) => ({
            note: data?.entities[noteId]
        })
    })

    const navigate = useNavigate();

    if(note){
        const created = new Date(note.createdAt).toLocaleString('en-US', {
        day: 'numeric', month: 'long'})
        
        const updated = new Date(note.updatedAt).toLocaleString('en-US', {
        day: 'numeric', month: 'long'})

        const handleEdit = () => navigate(`/dash/notes/${noteId}`)

        return (
            <tr className='hover:bg-green-100 user relative'>
                <td className='z-50 px-4 py-3 border border-slate-300 text-center'>
                    {note.completed
                        ? <span className=''>Completed</span>
                        : <span className=''>Pending</span>
                    }
                </td>
                <td className='z-50 px-4 py-3 border border-slate-300 text-center'>{created}</td>
                <td className='z-50 px-4 py-3 border border-slate-300 text-center'>{updated}</td>
                <td className='z-50 px-4 py-3 border border-slate-300 text-center'>{note.title}</td>
                <td className='z-50 px-4 py-3 border border-slate-300 text-center'>{note.username}</td>

                <td className='z-50 px-4 py-3 border border-slate-300 text-center'>
                    <button
                        className='hover:cursor-pointer hover:text-blue-300'
                        onClick={handleEdit}

                    >
                        <FontAwesomeIcon icon={faPenToSquare}/>
                    </button>
                </td>
            </tr>
        )

    }
    else return null
}

export default Note