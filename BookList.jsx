import { useContext, useState } from "react";
import { RoleContext } from "./RoleContext";

function BookList() {
    const { role } = useContext(RoleContext);

    const [books, setBooks] = useState([
        { id: 1, title: "Clean Code" },
        { id: 2, title: "You Don't Know JS" },
    ]);

    const deleteBook = (id) => {
        setBooks(books.filter((book) => book.id !== id));
    };

    const editBook = (id, newTitle) => {
        setBooks(
            books.map((book) =>
                book.id === id ? { ...book, title: newTitle } : book
            )
        );
    };

    return (
        <div>
            <h2>Book List</h2>
            
            <ul>
                {books.map((book) => (
                    <li key={book.id}>
                        {role === "admin" ? (
                            <>
                            <input
                                type="text"
                                value={book.title}
                                onChange={(e) =>
                                    editBook(book.id, e.target.value)
                                }
                            />
                            <button onClick={() => deleteBook(book.id)}>
                                Delete
                            </button>
                            </>
                        ) : (
                        <span>{book.title}</span>
                        )}
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default BookList;
