import './RegisterPage.css';
import { useNavigate } from 'react-router-dom';
import { useState , useEffect } from 'react';


export function RegisterPage(){
    const navigate = useNavigate();
    const [username , setUsername] = useState('');
    const [email , setEmail] = useState('');
    const [password , setPassword] = useState('');


    return(
        <>
        
        <form className="registerForm">
            <button type='button' className='BackButton' onClick={()=>navigate(-1)}>Back</button>


            <label htmlFor="username">UserName</label>  
            <input type="text" id="username" placeholder="UserName" className="username" title="Enter the username" required/>

            <label htmlFor="email">Email</label>
            <input type="email" id="email" placeholder="Email" className="email" title="Enter a valid email" required/>

            <label htmlFor="password">Password</label>
            <input type="password"  id="password" placeholder="Password" className="password" title="Put the Password" required/>

            

            <input type="submit" value="submit" className='submitButton'/>
        </form>
        </>

    );
}