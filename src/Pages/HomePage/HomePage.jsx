import { Link } from "react-router-dom";
import "./HomePage.css";
import { useEffect } from "react";
import axios from 'axios';
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

export function HomePage() {
    const navigate = useNavigate();

    useEffect(() => {
        async function checkCookie(){
            try{
                await axios.get("http://localhost:3000/api/auth/checkCookie",{
                    withCredentials : true
                })

                navigate("/dashboard");
            }catch(err){
                toast.error("You have to login first");
            }
        }
        checkCookie();
    },[]);


    return (
        <div className="homeContainer">

            <div className="heroSection">

                <h1 className="homeTitle">
                    My Notepad
                </h1>

                <p className="homeText">
                    Capture your ideas, organize your thoughts,
                    and keep every important note in one secure place.
                </p>

                <div className="buttonSection">
                    <Link to="/loginPage">
                        <button className="loginButton">
                            Login
                        </button>
                    </Link>

                    <Link to="/registerPage">
                        <button className="registerButton">
                            Register
                        </button>
                    </Link>
                </div>

            </div>

            <div className="notePreview">

                <h2>Today's Note</h2>

                <hr />

                <p>
                    ✔ Learn React
                </p>

                <p>
                    ✔ Build a Notepad Project
                </p>

                <p>
                    ✔ Connect Backend
                </p>

                <p>
                    ✔ Deploy Project
                </p>

            </div>

        </div>
    );
}