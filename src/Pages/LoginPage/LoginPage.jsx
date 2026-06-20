import { useState } from "react";
import './LoginPage.css';
import { useNavigate } from "react-router-dom";


export function LoginPage(){
    const navigate= useNavigate();
    const [showPassword , setShowPassword] = useState(false);
    return(
        <>    
            <form className="loginForm">
                <button type="button" className="BackButton" onClick={() => navigate(-1)} >Back</button>

                <label htmlFor="nameEmail">Enter username/email</label>
                <input type="text" placeholder="Username Or Email" id="nameEmail" className="nameEmail" title="Please enter username or password" required />
                
                <label htmlFor="loginPassword">Password</label>
                <input type={showPassword ? "text" : "password"} id="loginPassword" className="loginPassword" placeholder="Password" title="Please enter the Password" required/> 
                <button type="button" className="showType" onClick={() => {setShowPassword(!showPassword)}}>{showPassword ? "Hide" : "Show"}</button>

                <input type="submit"  className="login" value="Login" />

            </form>
        </>
    );
}