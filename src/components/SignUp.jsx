import { useState } from "react";
import { Link, useNavigate } from "react-router";

function SignUp({users,setUsers}) {
    const [name, setname] = useState("")
    const [password, setpassword] = useState("")    
    const navigate = useNavigate();

    function Addusers(users, name, password) {
        let newUsers = [...users, {
            "id":users.length + 1,
            "username": name,
            "password": password
        }];
        console.log("newly added ",newUsers)
        setUsers(newUsers)
        setname('')
        setpassword('')
        navigate('/')
    }
    return (
        <div>
            <h1 className='text-3xl my-1'>Hey Hi 👋</h1>
            <p>You can Signup Here :)</p>
            <div className='flex flex-col flex-shrink'>
                <input type="text" placeholder='Username' className='inline-block w-1/6 border border-blue-800 my-2 p-0.5 rounded-md' onChange={(e) => { setname(e.target.value) }} value={name} />
                <input type="password" placeholder='Password ' className='inline-block w-1/6 border border-blue-800 my-2 p-0.5 rounded-md ' onChange={(e) => { setpassword(e.target.value) }} value={password} />
                <input type="text" placeholder='Confirm Password' className='inline-block w-1/6 border border-blue-800 my-2 p-0.5 rounded-md' />
                <button className='inline-block w-1/12 bg-[#FFA30D] my-2 p-0.5 rounded-md text-[1vw]' onClick={() => Addusers(users, name, password)}>Sign Up</button>
            </div>
            <p>Have an Account Already <Link to='/'>Login</Link> </p>
        </div>
    )
}
export default SignUp