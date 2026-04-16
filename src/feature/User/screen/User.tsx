import { useContext } from "react";
import { AuthContext } from "../../../context/AuthContext";

const User = () => {
    const auth = useContext(AuthContext);
    const user = auth?.getUser();

    const initials = [user?.firstName, user?.lastName]
        .filter(Boolean)
        .map(n => n![0].toUpperCase())
        .join("") || user?.username?.[0].toUpperCase() || "U";

    const fullName = [user?.firstName, user?.lastName].filter(Boolean).join(" ");

    return (
        <div style={{
            minHeight: "calc(100vh - 60px)",
            display: "flex",
            alignItems: "flex-start",
            justifyContent: "center",
            padding: "48px 24px",
            boxSizing: "border-box",
        }}>
            <div style={{ width: "100%", maxWidth: 520 }}>

                {/* Avatar + name header */}
                <div style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: 12,
                    marginBottom: 32,
                }}>
                    {user?.image ? (
                        <img
                            src={user.image}
                            alt={user.username}
                            style={{
                                width: 96,
                                height: 96,
                                borderRadius: "50%",
                                objectFit: "cover",
                                border: "3px solid var(--accent)",
                            }}
                        />
                    ) : (
                        <div style={{
                            width: 96,
                            height: 96,
                            borderRadius: "50%",
                            background: "var(--accent)",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontSize: 36,
                            fontWeight: 600,
                            color: "#fff",
                            flexShrink: 0,
                        }}>
                            {initials}
                        </div>
                    )}

                    <div style={{ textAlign: "center" }}>
                        {fullName && (
                            <h2 style={{ margin: "0 0 4px", fontSize: 22 }}>{fullName}</h2>
                        )}
                        <p style={{ color: "var(--accent)", fontSize: 14, fontWeight: 500 }}>
                            @{user?.username}
                        </p>
                    </div>
                </div>

                {/* Info card */}
                <div style={{
                    border: "1px solid var(--border)",
                    borderRadius: 12,
                    overflow: "hidden",
                }}>
                    <div style={{
                        padding: "12px 20px",
                        background: "var(--accent-bg)",
                        borderBottom: "1px solid var(--accent-border)",
                    }}>
                        <span style={{ fontSize: 12, fontWeight: 600, color: "var(--accent)", textTransform: "uppercase", letterSpacing: "0.06em" }}>
                            Account Details
                        </span>
                    </div>

                    <Field label="Full Name" value={fullName} />
                    <Field label="Username" value={user?.username ? `@${user.username}` : undefined} />
                    <Field label="Email" value={user?.email} />
                    <Field label="Gender" value={user?.gender} capitalize last />
                </div>
            </div>
        </div>
    );
};

const Field = ({
    label,
    value,
    capitalize,
    last,
}: {
    label: string;
    value?: string;
    capitalize?: boolean;
    last?: boolean;
}) => (
    <div style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "14px 20px",
        borderBottom: last ? "none" : "1px solid var(--border)",
        gap: 16,
    }}>
        <span style={{ fontSize: 14, color: "var(--text)", flexShrink: 0 }}>{label}</span>
        <span style={{
            fontSize: 14,
            color: value ? "var(--text-h)" : "var(--border)",
            textTransform: capitalize ? "capitalize" : undefined,
            fontWeight: value ? 500 : 400,
            textAlign: "right",
            wordBreak: "break-all",
        }}>
            {value || "Not set"}
        </span>
    </div>
);

export default User;
