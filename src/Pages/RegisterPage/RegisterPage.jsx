import './RegisterPage.css';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import axios from "axios";


export function RegisterPage(){
    const navigate = useNavigate();
    const [showPassword , setShowPassword] = useState(false);

    const [username , setUsername] = useState('');
    const [email , setEmail] = useState('');
    const [password , setPassword] = useState('');
    const [errMessage , setErrMessage] = useState('');

    async function handleSubmit(e){
        e.preventDefault();

        try{
            const response =await axios.post("http://localhost:3000/api/auth/register",{
                username: username,
                email : email,
                password : password
            });

            console.log(response);
            setUsername('');
            setEmail('');
            setPassword('');

            navigate('/loginPage');
        }catch(err){
            console.log(err);
            const message = err.response?.data?.message || "Something went wrong";
            setErrMessage(message);
            alert(message);
        }

    }


    return(
        <>
        
        <form className="registerForm" onSubmit={handleSubmit}>
            <button type='button' className='BackButton' onClick={()=>navigate(-1)}>Back</button>


            <label htmlFor="username">UserName</label>  
            <input type="text" id="username" placeholder="UserName" className="username" title="Enter the username" onChange={(e) => setUsername(e.target.value)} value={username} required/>

            <label htmlFor="email">Email</label>
            <input type="email" id="email" placeholder="Email" className="email" title="Enter a valid email" onChange={(e) => setEmail(e.target.value)} value={email} required/>

            <label htmlFor="password">Password</label>
            <input type={showPassword ? "text" : "password"}  id="password" placeholder="Password" className="password" title="Put the Password" onChange={(e) => setPassword(e.target.value)} value={password}required/>
            <button type='button' className='show-Type' onClick={() => setShowPassword(!showPassword)}>{showPassword ? "Hide": "Show"}</button>

            

            <input type="submit" value="Register" className='submitButton'/>
        </form>
        </>

    );
}