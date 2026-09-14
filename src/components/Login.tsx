import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import type { AppDispatch } from "../app/store";
import { login } from "../features/auth/authSlice";
import type { UserRole } from "../types/auth";

function Login() {

    const dispatch = useDispatch<AppDispatch>();
    const navigate = useNavigate();

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = () => {

        let role: UserRole | null = null;

        if (password !== "123456") {
            alert("Invalid Password");  
            return;
        }

        switch (username.toLowerCase()) {

            case "admin":
                role = "Admin";
                break;

            case "editor":
                role = "Editor";
                break;

            case "viewer":
                role = "Viewer";
                break;

            default:
                alert("Invalid Username");
                return;

        }

        const fakeToken =
            "jwt-" +
            Math.random().toString(36).substring(2);

        console.log("Login button clicked");
        console.log(fakeToken);    

        dispatch(
            login({
                token: fakeToken,
                user: {
                    username,
                    role,
                },
            })
        );
        
        console.log("After dispatch:", localStorage.getItem("token"));

        navigate("/");
    };

    return (

        <div
            className="container d-flex justify-content-center align-items-center"
            style={{ minHeight: "100vh" }}
        >

            <div
                className="card shadow-lg p-4"
                style={{ width: "400px" }}
            >

                <h2 className="text-center mb-4">
                    Login
                </h2>

                <input
                    className="form-control mb-3"
                    placeholder="Username"
                    value={username}
                    onChange={(e) =>
                        setUsername(e.target.value)
                    }
                />

                <input
                    type="password"
                    className="form-control mb-3"
                    placeholder="Password"
                    value={password}
                    onChange={(e) =>
                        setPassword(e.target.value)
                    }
                />

                <button
                    className="btn btn-primary w-100"
                    onClick={handleLogin}
                >
                    Login
                </button>

                <hr />

                <small className="text-muted">

                    Demo Accounts

                    <br />

                    admin / 123456

                    <br />

                    editor / 123456

                    <br />

                    viewer / 123456

                </small>

            </div>

        </div>

    );
}

export default Login;