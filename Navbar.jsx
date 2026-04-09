import { useEffect } from "react";
import { useCookies } from "react-cookie";
import { useNavigate } from "react-router-dom";
import { useUser } from "./ContextProvider";
import "./navbar.css";

export default function Navbar() {
    const [cookies, setCookies, removeCookies] = useCookies([]);
    const navigate = useNavigate();
    const user = useUser();

    const logOut = async () => {
        removeCookies("jwt");
        localStorage.removeItem("refreshed");
        navigate("/login");
    };

    useEffect(() => {}, []);

    return (
        <header>
            <nav className="navbar navbar-expand-lg navbar-dark bg-dark fixed-top shadow-sm">
                <div className="container-fluid">
                    {/* Brand / Logo */}
                    <a className="navbar-brand fw-bold fs-4 text-white" href="/">
                        Supply chain management for indian army⚔️
                    </a>

                    {/* Mobile toggle */}
                    <button
                        className="navbar-toggler"
                        type="button"
                        data-bs-toggle="collapse"
                        data-bs-target="#navbarSupportedContent"
                        aria-controls="navbarSupportedContent"
                        aria-expanded="false"
                        aria-label="Toggle navigation"
                    >
                        <span className="navbar-toggler-icon"></span>
                    </button>

                    {/* Right side */}
                    <div
                        className="collapse navbar-collapse justify-content-end"
                        id="navbarSupportedContent"
                    >
                        <ul className="navbar-nav me-3">
                            <li className="nav-item">
                                <span className="nav-link text-light fw-semibold">
                                    👤 {user || "Guest"}
                                </span>
                            </li>
                        </ul>
                        <button
                            className="btn btn-outline-light rounded-pill px-3 fw-semibold"
                            onClick={logOut}
                        >
                            Logout
                        </button>
                    </div>
                </div>
            </nav>
        </header>
    );
}
