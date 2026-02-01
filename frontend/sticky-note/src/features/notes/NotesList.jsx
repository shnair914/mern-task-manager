import React from 'react'
import { useGetNotesQuery } from './notesApiSlice'
import Note  from './Note'
import useAuth from '../../hooks/useAuth'

const NotesList = () => {

  const { username, isManager, isAdmin } = useAuth();
  const {
    data: notes,
    isLoading,
    isSuccess,
    isError,
    error,

  }
   = useGetNotesQuery('notesList', {
    pollingInterval: 60000,
    refetchOnFocus: true,
    refetchOnMountOrArgChange: true
   });

  let content;

  if (isLoading){
    content = <p>Loading...</p>
  }

  if(isError){
    console.log("RTK Query Error:", error)
    content = <p className='errmsg'>{error?.data?.message} Something went wrong</p>
  }

  if(isSuccess){
    const { ids, entities } = notes;

    let filterIds
    if(isManager || isAdmin){
      filterIds = [...ids];
    } else{
      filterIds = ids.filter(noteId => entities[noteId].username === username);
    }

    const tableContents = ids?.length && filterIds.map(noteId => <Note key={noteId} noteId={noteId}/>)      
    
    content = (
      <table className='w-4/7 h-125 bg-white border border-gray-300 mx-auto mt-10'>
        <thead className='bg-emerald-500 text-white'>
          <tr>
            <th scope='col' className='border border-slate-300  px-3 py-2'>Status</th>
            <th scope='col' className='border border-slate-300  px-3 py-2'>Created</th>
            <th scope='col' className='border border-slate-300  px-3 py-2'>Updated</th>
            <th scope='col' className='border border-slate-300  px-3 py-2'>Title</th>
            <th scope='col' className='border border-slate-300  px-3 py-2'>Owner</th>
            <th scope='col' className='border border-slate-300  px-3 py-2'>Edit</th>
          </tr>
        </thead>
        <tbody className='text-gray-600'>
          {tableContents}
        </tbody>
      </table>
    )
  }

  return content;
}

export default NotesList