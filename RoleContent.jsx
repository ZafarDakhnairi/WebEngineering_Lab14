import { createContext, useState } from "react";

export const RoleContext = createContext();

export function RoleProvider({ children }) {
    const [role, setRole] = useState("user");

    const toggleRole = () => {
        setRole((prev) => (prev === "user" ? "admin" : "user"));
    };

    return (
        <RoleContext.Provider value={{ role, toggleRole }}>
            {children}
        </RoleContext.Provider>
    );
}
