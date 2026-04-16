import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

const NavBar = () => {
    const [open, setOpen] = useState(false);
    const auth = useContext(AuthContext);
    const navigate = useNavigate();

    function handleLogout() {
        auth?.handleLogout();
        navigate("/login");
    }

    return (
        <nav className="navbar" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "0 24px" }}>
            <h1 style={{ margin: 0, fontSize: "24px" }}>Product Store</h1>

            <div style={{ position: "relative" }}>
                <div
                    onClick={() => setOpen(prev => !prev)}
                    style={{
                        width: 38,
                        height: 38,
                        borderRadius: "50%",
                        background: "var(--accent)",
                        color: "#fff",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontWeight: 600,
                        fontSize: 14,
                        cursor: "pointer",
                        userSelect: "none",
                    }}
                >
                    {auth?.getUser().username?.[0].toUpperCase() || "U"}
                </div>

                {open && (
                    <div style={{
                        position: "absolute",
                        right: 0,
                        top: "calc(100% + 8px)",
                        background: "var(--bg)",
                        border: "1px solid var(--border)",
                        borderRadius: 8,
                        boxShadow: "var(--shadow)",
                        minWidth: 140,
                        zIndex: 100,
                        overflow: "hidden",
                    }}>
                        <button style={menuItemStyle} onClick={() => { navigate("/user"); setOpen(false); }} >
                            Profile
                        </button>
                        <button style={{ ...menuItemStyle, color: "#ef4444" }} onClick={handleLogout}>
                            Logout
                        </button>
                    </div>
                )}
            </div>
        </nav>
    );
};

const menuItemStyle: React.CSSProperties = {
    display: "block",
    width: "100%",
    padding: "10px 16px",
    background: "none",
    border: "none",
    textAlign: "left",
    fontSize: 14,
    cursor: "pointer",
    color: "var(--text-h)",
};

export default NavBar;
