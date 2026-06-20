import './RegisterPage.css';
import { useNavigate } from 'react-router-dom';


export function RegisterPage(){
    const navigate = useNavigate();
    return(
        <>
        
        <form className="registerForm">
            <button type='button' className='BackButton' onClick={()=>navigate(-1)}>Back</button>


            <label htmlFor="username">UserName</label>  
            <input type="text" id="username" placeholder="UserName" className="username" title="Enter the username"/>

            <label htmlFor="email">Email</label>
            <input type="email" id="email" placeholder="Email" className="email" title="Enter a valid email"/>

            <label htmlFor="password">Password</label>
            <input type="password"  id="password" placeholder="Password" className="password" title="Put the Password" />

            

            <input type="submit" value="submit" className='submitButton'/>
        </form>
        </>

    );
}