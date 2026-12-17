import { useState, useEffect } from "react";

interface Books {
    id: number;
    title: string;
    author: string;
    genre: string;
    availability: string;
}

function App() {

    const [resources, setLibrary] = useState<Books[]>([]);

    useEffect(() => {

        fetch("http://localhost:3000/api/library")
            .then(res => {
                if (!res.ok) {
                    throw new Error("Failed to load");
                }

                return res.json();
            })
            .then(data => {
                setLibrary(data);
            })
           

    }, []);


    return (
        <div>
            <h1>Library</h1>
            <table>
              <thead>
                <th>ID</th>
                <th>Title</th>
                <th>Author</th>
                <th>Genre</th>
                <th>Availability</th>
              </thead> 
              <tbody>
                {resources.map(book => (
                  <tr key={book.id}>
                    <td>{book.id}</td>
                    <td>{book.title}</td>
                    <td>{book.author}</td>
                    <td>{book.genre}</td>
                    <td>{book.availability}</td>
                  </tr>
                ))}
              </tbody>
            </table>
                    {/* <p>ID: {book.id}</p>
                    <p>Title: {book.title}</p>
                    <p>Author: {book.author}</p>
                    <p>Genre: {book.genre}</p>
                    <p>Availability: {book.availability}</p> */}

        </div>
    );

    
}

export default App;