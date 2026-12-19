import './App.css';
import { useState } from "react";
import SignUp from './components/SignUp';
import Login from './components/Login';
import Actodo from './components/Actodo';
import {Routes, Route } from "react-router";

function App() {

      const [users, setUsers] = useState([]);

  return (
    <div className='bg-black p-16'>
      <div className="border border-green-500 bg-white p-10 rounded-md">
        <Routes>
          <Route path='/' element={<Login users={users} setUsers={setUsers}/>}></Route>
          <Route path='/signup' element={<SignUp users={users} setUsers={setUsers}/>}></Route>
          <Route path='/landing' element={<Actodo/>}></Route>
        </Routes>
    </div>
    </div >
  );
}
export default App;
