import { useContext } from "react";
import { RoleContext } from "./RoleContext";

function RoleSwitcher() {
    const { role, toggleRole } = useContext(RoleContext);

    return (
        <div>
            <p>Current Role: <strong>{role}</strong></p>
            <button onClick={toggleRole}>
                Switch Role
            </button>
        </div>
    );
}

export default RoleSwitcher;
