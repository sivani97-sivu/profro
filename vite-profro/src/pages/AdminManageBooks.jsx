import React, { useState, useEffect } from "react";
import axios from "axios";

const BASE_URL = "http://localhost:5000/api"; // your backend URL

const AdminManageBooks = () => {
  const [books, setBooks] = useState([]);
  const [newBook, setNewBook] = useState({
    title: "",
    author: "",
    publicationYear: "",
    genre: "",
    ISBN: "",
  });
  const [editingIndex, setEditingIndex] = useState(null);
  const [editBook, setEditBook] = useState({
    title: "",
    author: "",
    publicationYear: "",
    genre: "",
    ISBN: "",
  });

  // Fetch all books
  useEffect(() => {
    fetchBooks();
  }, []);

  const fetchBooks = async () => {
    try {
      const res = await axios.get(`${BASE_URL}/books`);
      setBooks(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  // Add new book
  const addBook = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${BASE_URL}/books`, newBook);
      fetchBooks();
      setNewBook({ title: "", author: "", publicationYear: "", genre: "", ISBN: "" });
    } catch (err) {
      console.error(err);
    }
  };

  // Delete book
  const deleteBook = async (id) => {
    if (window.confirm("Are you sure you want to delete this book?")) {
      try {
        await axios.delete(`${BASE_URL}/books/${id}`);
        fetchBooks();
      } catch (err) {
        console.error(err);
      }
    }
  };

  // Edit book
  const startEditBook = (index) => {
    setEditingIndex(index);
    setEditBook({ ...books[index] });
  };

  const cancelEdit = () => {
    setEditingIndex(null);
    setEditBook({ title: "", author: "", publicationYear: "", genre: "", ISBN: "" });
  };

  const saveEditBook = async () => {
    try {
      const book = books[editingIndex];
      await axios.put(`${BASE_URL}/books/${book._id}`, editBook);
      fetchBooks();
      cancelEdit();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold text-emerald-900 mb-4">Manage Books</h1>

      {/* Add Book Form */}
      <form onSubmit={addBook} className="bg-white p-4 rounded shadow mb-6 space-y-3">
        <h2 className="text-xl font-bold text-emerald-800">Add New Book</h2>
        {["title", "author", "publicationYear", "genre", "ISBN"].map((field) => (
          <input
            key={field}
            name={field}
            value={newBook[field]}
            onChange={(e) => setNewBook({ ...newBook, [field]: e.target.value })}
            placeholder={field.toUpperCase()}
            className="inputBox w-full"
            required
          />
        ))}
        <button className="btnPrimary w-full">Add Book</button>
      </form>

      {/* Book List */}
      <h2 className="text-2xl font-semibold mb-2">Existing Books</h2>
      {books.length === 0 ? (
        <p>No books yet.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {books.map((book, index) => (
            <div key={book._id} className="bg-white p-4 rounded shadow">
              {editingIndex === index ? (
                <>
                  {["title", "author", "publicationYear", "genre", "ISBN"].map((field) => (
                    <input
                      key={field}
                      value={editBook[field]}
                      onChange={(e) => setEditBook({ ...editBook, [field]: e.target.value })}
                      placeholder={field.toUpperCase()}
                      className="inputBox w-full mb-2"
                    />
                  ))}
                  <button onClick={saveEditBook} className="btnPrimary mr-2">Save</button>
                  <button onClick={cancelEdit} className="btnSecondary">Cancel</button>
                </>
              ) : (
                <>
                  <h3 className="font-bold">{book.title}</h3>
                  <p>Author: {book.author}</p>
                  <p>Year: {book.publicationYear}</p>
                  <p>Genre: {book.genre}</p>
                  <p>ISBN: {book.ISBN}</p>
                  <p>Status: {book.status}</p>
                  <div className="mt-2 flex gap-2">
                    <button onClick={() => startEditBook(index)} className="px-3 py-1 bg-blue-500 text-white rounded">Edit</button>
                    <button onClick={() => deleteBook(book._id)} className="px-3 py-1 bg-red-500 text-white rounded">Delete</button>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminManageBooks;
