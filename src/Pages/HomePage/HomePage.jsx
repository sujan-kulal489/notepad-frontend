import { Link } from "react-router-dom";
import "./HomePage.css";

export function HomePage() {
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