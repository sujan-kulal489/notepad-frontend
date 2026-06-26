import { useState } from "react";
import './LoginPage.css';
import { useNavigate } from "react-router-dom";
import axios from "axios";


export function LoginPage(){
    const navigate= useNavigate();
    const [showPassword , setShowPassword] = useState(false);

    const [errorMessage , setErrorMessage]=useState('');
    const [identifier , setIdentifier] = useState('');
    const [password , setPassword] = useState('');


    async function handleLogin(e){
        e.preventDefault();

        try{
            const response=await axios.post("http://localhost:3000/api/auth/login" , {
                usernameOrEmail : identifier ,
                password: password
            },
            {
                withCredentials: true 
            });

            console.log(response);

            navigate("/dashboard");
        }catch(err){
            console.log(err.response);
            const message= err.response?.data?.message || "Spmething went wrong";
            setErrorMessage(message);
            alert(message);
        }
    }



    return(
        <>    
            <form className="loginForm" onSubmit={handleLogin}>
                <button type="button" className="BackButton" onClick={() => navigate(-1)} >Back</button>

                <label htmlFor="nameEmail">Enter username/email</label>
                <input type="text" placeholder="Username Or Email" id="nameEmail" className="nameEmail" title="Please enter username or password" onChange={(e) => setIdentifier(e.target.value)} value={identifier} required />
                
                <label htmlFor="loginPassword">Password</label>
                <input type={showPassword ? "text" : "password"} id="loginPassword" className="loginPassword" placeholder="Password" title="Please enter the Password" value={password} onChange={(e) => setPassword(e.target.value)} required/> 
                <button type="button" className="showType" onClick={() => {setShowPassword(!showPassword)}}>{showPassword ? "Hide" : "Show"}</button>

                <input type="submit"  className="login" value="Login" />

            </form>
        </>
    );
}