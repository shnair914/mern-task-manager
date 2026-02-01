import './App.css'
import { Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import Public from './components/Public';
import Login from './features/auth/Login';
import DashLayout from './components/DashLayout';
import Welcome from './features/auth/Welcome';
import NotesList from './features/notes/NotesList';
import UsersList from './features/users/UsersList';
import EditUser from './features/users/EditUser';
import NewUserForm from './features/users/NewUserForm';
import EditNote from './features/notes/EditNote';
import NewNote from './features/notes/NewNote'; 
import Prefetch from './features/auth/Prefetch';
import PersistLogin from './features/auth/PersistLogin';
import FloatingShape from './components/FloatingShape';
import { ROLES } from './config/roles';
import RequireAuth from './features/auth/RequireAuth';

function App() {


  return (
    <div className='bg-linear-to-br from-blue-900 via-black to-indigo-950 relative overflow-hidden'>
      <FloatingShape color='bg-green-500' size='h-64 w-64' top='10%' left='20%' delay={0}/>
      <FloatingShape color='bg-lime-500' size='h-64 w-64' top='50%' left='80%' delay={3}/>
      <FloatingShape color='bg-emerald-500' size='h-64 w-64' top='70%' left='30%' delay={4}/>
       <FloatingShape color='bg-blue-500' size='h-64 w-64' top='30%' left='-10%' delay={2}/>
      <Routes>
        <Route path='/' element={<Layout/>}>
        {/* Public routes */}
          <Route index element={<Public/>}/>
          <Route path='login' element={<Login/>}/>

        {/* Protected routes */}
        <Route element={<PersistLogin/>}>
          <Route element={<RequireAuth allowedRoles={[...Object.values(ROLES)]}/>}>
            <Route element={<Prefetch/>}>
              
                <Route path='dash' element={<DashLayout/>}>
                  <Route index element={<Welcome/>}/>

                  
                    <Route path='users'>
                      <Route element={<RequireAuth allowedRoles={[ROLES.Manager, ROLES.Admin]}/>}>
                        <Route index element={<UsersList/>}/>
                        <Route path=':id' element={<EditUser/>}/>
                        <Route path='new' element={<NewUserForm/>}/>
                      </Route>
                    </Route>
                

                  <Route path='notes'>
                      <Route index element={<NotesList/>}/>
                      <Route path=':id' element={<EditNote/>}/>
                      <Route path='new' element={<NewNote/>}/>
                  </Route>

                </Route> 
            </Route>
          </Route>
         
        </Route>
        </Route>
      </Routes>
    </div>
  )
}

export default App
