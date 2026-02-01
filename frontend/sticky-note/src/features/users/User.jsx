import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPenToSquare } from '@fortawesome/free-solid-svg-icons'
import { useNavigate } from 'react-router-dom';
import { useGetUsersQuery } from './usersApiSlice';

const User = ({ userId }) => {
    const {user} = useGetUsersQuery("usersList", {
        selectFromResult: ({data}) => ({
            user: data?.entities[userId]
        }),
    }) 
    const navigate = useNavigate();
    
    if(user){
        const handleEdit = () => navigate(`${userId}`);

        const userRolesString = user.roles.toString().replaceAll(',', ', ');

        const cellStatus = user.active ? '' : 'table__cell--invactive'

        return (
            <tr className='hover:bg-green-100 user relative '>
                <td className={`z-50 px-4 py-3 border border-slate-300 text-center ${cellStatus}`}>{user.username}</td>
                <td className={`z-50 px-4 py-3 border border-slate-300 text-center ${cellStatus}`}>{userRolesString}</td>
                <td className={`z-50 px-4 py-3 border border-slate-300 text-center ${cellStatus}`}>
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


export default User