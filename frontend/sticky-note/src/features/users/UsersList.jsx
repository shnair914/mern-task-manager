import React from 'react'
import { useGetUsersQuery } from './usersApiSlice'
import User from './User';

const UsersList = () => {
  const {
    data: users,
    isLoading,
    isSuccess,
    isError,
    error
  } = useGetUsersQuery('usersList', {
    pollingInterval: 60000,
    refetchOnFocus: true,
    refetchOnMountOrArgChange: true
  });

  let content;

  if (isLoading) content = <p>Loading... </p>

  if(isError){
    content = <p className='errmsg'>{error?.data?.message}</p>
  }

  if (isSuccess){

    const { ids } = users

    const tableContent = ids?.length 
      ? ids.map(userId => <User key={userId} userId={userId}/>)
      : null

    content = (
      <table className='w-4/7 h-125 bg-white border border-gray-300 mx-auto mt-10'>
        <thead className='bg-emerald-500 text-white'>
          <tr className=''>
            <th scope='col' className=' border border-slate-300  px-3 py-2'>
              Username
            </th>
            <th scope='col' className='border border-slate-300 px-3 py-2'>
              Roles
            </th>
            <th scope='col' className='border border-slate-300 px-3 py-2 '>
              Edit
            </th>
          </tr>
        </thead>
        <tbody className='text-gray-600 border-slate-300'>
              {tableContent}
        </tbody>
      </table>

    )


  }

  return content;
}

export default UsersList