import { RoleProvider } from "./RoleContext";
import RoleSwitcher from "./RoleSwitcher";
import BookList from "./BookList";

function App() {
    return (
        <RoleProvider>
            <RoleSwitcher />
            <BookList />
        </RoleProvider>
    );
}

export default App;
