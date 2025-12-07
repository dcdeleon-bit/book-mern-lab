import React, { useEffect, useState } from "react";
import axios from "axios";

export default function BookList({ refetch }) {
  const [books, setBooks] = useState([]);

  useEffect(() => { getBooks(); }, [refetch]);

  const getBooks = async () => {
    try {
      const res = await axios.get("http://localhost:5000/books");
      setBooks(res.data);
    } catch (err) {
      console.error(err);
      alert("Error fetching books: " + err.message);
    }
  };

  const deleteBook = async id => {
    if (!window.confirm("Delete this book?")) return;
    await axios.delete(`http://localhost:5000/books/${id}`);
    getBooks();
  };

  const editBook = async (id) => {
    const title = prompt("New title:");
    const genre = prompt("New genre:");
    if (!title && !genre) return;
    await axios.put(`http://localhost:5000/books/${id}`, { ...(title && { title }), ...(genre && { genre }) });
    getBooks();
  };

  return (
    <div className="p-2">
      <h3 className="text-lg font-bold">📚 Library Books</h3>
      {books.map(b => (
        <div key={b._id} className="border p-2 m-1 rounded shadow">
          <b>{b.title}</b> — {b.author} ({b.year}) <br/>
          Genre: {b.genre} <br/>
          <button onClick={() => editBook(b._id)} className="bg-yellow-500 text-white p-1 m-1 rounded">Edit</button>
          <button onClick={() => deleteBook(b._id)} className="bg-red-600 text-white p-1 m-1 rounded">Delete</button>
        </div>
      ))}
    </div>
  );
}