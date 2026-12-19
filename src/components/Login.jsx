import { Link } from "react-router";
import { useState } from "react";
import { useNavigate } from "react-router";

function Login({ users, setUsers }) {

    const [name, setname] = useState("");
    const [password, setpassword] = useState("");
    const navigate = useNavigate();

    function Checkuser(users) {
        console.log("users from login", users)
        const validUser = users.find((item) => (
            item.username == name && item.password == password
        ))
        if (validUser) {
            navigate('/landing',{"state":{"username":name}})
        } else {
            alert("invalid user Please Sign up before Login")
        }
        setname("");
        setpassword("");
    }
    return (
        <div>
            <h1 className='text-3xl'>Hey Hi 👋</h1>
            <p>I Help You Manage Your Activities If You Login :)</p>
            <div className='flex flex-col flex-shrink'>
                <input type="text" placeholder='Username' className='inline-block w-1/6 border border-blue-800 my-2 p-0.5 rounded-md' value={name} onChange={(e) => { setname(e.target.value) }} />
                <input type="password" placeholder='Password ' className='inline-block w-1/6 border border-blue-800 my-2 p-0.5 rounded-md ' value={password} onChange={(e) => { setpassword(e.target.value) }} />
                <button className='inline-block w-1/12 bg-[#8271D5] border border-blue-800 my-2 p-0.5 rounded-md text-[1vw]' onClick={() => { Checkuser(users) }}>Login</button>
            </div>
            <p>Dont Have an Account <Link to='/signup'>Signup</Link> </p>
        </div>
    )
}
export default Login