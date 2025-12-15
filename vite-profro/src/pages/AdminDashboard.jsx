import React, { useState, useEffect } from "react";
import axios from "axios";

// Replace with your backend URL
const BASE_URL = "http://localhost:5000/api";

const AdminDashboard = () => {
  const [users, setUsers] = useState([]);
  const [books, setBooks] = useState([]);
  const [newBook, setNewBook] = useState({
    title: "",
    author: "",
    isbn: "",
    price: "",
    rented: false,
  });
  const [editingIndex, setEditingIndex] = useState(null);
  const [editBook, setEditBook] = useState({
    title: "",
    author: "",
    isbn: "",
    price: "",
    rented: false,
  });

  /* -------------------- Fetch Data -------------------- */
  useEffect(() => {
    fetchUsers();
    fetchBooks();
  }, []);

  const fetchUsers = async () => {
    try {
      const res = await axios.get(`${BASE_URL}/users`);
      setUsers(res.data);
    } catch (err) {
      console.error("Error fetching users:", err);
    }
  };

  const fetchBooks = async () => {
    try {
      const res = await axios.get(`${BASE_URL}/books`);
      setBooks(res.data);
    } catch (err) {
      console.error("Error fetching books:", err);
    }
  };

  /* -------------------- User Actions -------------------- */
  const toggleBlockUser = async (index) => {
    try {
      const user = users[index];
      await axios.put(`${BASE_URL}/users/${user._id}/block`, {
        blocked: !user.blocked,
      });
      fetchUsers();
    } catch (err) {
      console.error(err);
    }
  };

  const deleteUser = async (index) => {
    if (window.confirm("Delete this user?")) {
      try {
        const user = users[index];
        await axios.delete(`${BASE_URL}/users/${user._id}`);
        fetchUsers();
      } catch (err) {
        console.error(err);
      }
    }
  };

  /* -------------------- Book Actions -------------------- */
  const toggleRental = async (index) => {
    try {
      const book = books[index];
      await axios.put(`${BASE_URL}/books/${book._id}/toggleRental`);
      fetchBooks();
    } catch (err) {
      console.error(err);
    }
  };

  const startEditBook = (index) => {
    setEditingIndex(index);
    setEditBook({ ...books[index] });
  };

  const cancelEdit = () => {
    setEditingIndex(null);
    setEditBook({
      title: "",
      author: "",
      isbn: "",
      price: "",
      rented: false,
    });
  };

  const saveEditBook = async () => {
    try {
      if (editingIndex !== null) {
        const book = books[editingIndex];
        await axios.put(`${BASE_URL}/books/${book._id}`, editBook);
        fetchBooks();
        cancelEdit();
      }
    } catch (err) {
      console.error(err);
    }
  };

  const deleteBook = async (index) => {
    if (window.confirm("Are you sure you want to delete this book?")) {
      try {
        const book = books[index];
        await axios.delete(`${BASE_URL}/books/${book._id}`);
        fetchBooks();
        if (editingIndex === index) cancelEdit();
      } catch (err) {
        console.error(err);
      }
    }
  };

  const addBook = async (e) => {
    e.preventDefault();
    try {
      const bookToAdd = { ...newBook, price: newBook.price || "0.00" };
      await axios.post(`${BASE_URL}/books`, bookToAdd);
      fetchBooks();
      setNewBook({ title: "", author: "", isbn: "", price: "", rented: false });
    } catch (err) {
      console.error(err);
    }
  };

  /* -------------------- Render -------------------- */
  return (
    <div
      className="min-h-screen bg-cover bg-center bg-fixed p-6"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=2070&q=80')",
      }}
    >
      <div className="absolute inset-0 bg-black/60"></div>

      <div className="relative z-10">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-2 text-center drop-shadow-lg">
          📚 Admin Dashboard
        </h1>
        <p className="text-center text-gray-300 mb-8 text-lg">
          Manage users, books, and system settings
        </p>

        {/* ================= USERS ================= */}
        <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl shadow-2xl p-6 mb-8">
          <h2 className="text-2xl font-bold text-white mb-6 pb-3 border-b border-white/20">
            👥 Users Management
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left min-w-full">
              <thead>
                <tr className="bg-white/20 text-white">
                  <th className="p-4 font-semibold">Name</th>
                  <th className="p-4 font-semibold">Email</th>
                  <th className="p-4 font-semibold">Status</th>
                  <th className="p-4 font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map((u, i) => (
                  <tr key={i} className="border-b border-white/10 hover:bg-white/5">
                    <td className="p-4 text-white font-medium">{u.name}</td>
                    <td className="p-4 text-gray-300">{u.email}</td>
                    <td className="p-4">
                      <span
                        className={`px-3 py-1.5 rounded-full text-sm font-medium ${
                          u.blocked
                            ? "bg-red-500/30 text-red-300 border border-red-400/50"
                            : "bg-emerald-500/30 text-emerald-300 border border-emerald-400/50"
                        }`}
                      >
                        {u.blocked ? "🚫 Blocked" : "✅ Active"}
                      </span>
                    </td>
                    <td className="p-4 flex gap-3">
                      <button
                        onClick={() => toggleBlockUser(i)}
                        className={`px-4 py-2 rounded-xl font-semibold transition ${
                          u.blocked
                            ? "bg-emerald-500 hover:bg-emerald-600 text-white"
                            : "bg-amber-500 hover:bg-amber-600 text-white"
                        }`}
                      >
                        {u.blocked ? "Unblock" : "Block"}
                      </button>
                      <button
                        onClick={() => deleteUser(i)}
                        className="px-4 py-2 bg-red-500/80 hover:bg-red-600 text-white rounded-xl font-semibold transition"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* ================= BOOKS ================= */}
        <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl shadow-2xl p-6 mb-8">
          <h2 className="text-2xl font-bold text-white mb-6 pb-3 border-b border-white/20">
            📚 Books Management
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left min-w-full">
              <thead>
                <tr className="bg-white/20 text-white">
                  <th className="p-4 font-semibold">Title</th>
                  <th className="p-4 font-semibold">Author</th>
                  <th className="p-4 font-semibold">ISBN</th>
                  <th className="p-4 font-semibold">Price ($)</th>
                  <th className="p-4 font-semibold">Status</th>
                  <th className="p-4 font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody>
                {books.map((b, i) => (
                  <tr key={i} className="border-b border-white/10 hover:bg-white/5">
                    <td className="p-4 text-white font-medium">
                      {editingIndex === i ? (
                        <input
                          type="text"
                          value={editBook.title}
                          onChange={(e) =>
                            setEditBook({ ...editBook, title: e.target.value })
                          }
                          className="w-full bg-white/20 border border-white/30 text-white rounded-lg px-3 py-2"
                        />
                      ) : (
                        b.title
                      )}
                    </td>
                    <td className="p-4 text-gray-300">
                      {editingIndex === i ? (
                        <input
                          type="text"
                          value={editBook.author}
                          onChange={(e) =>
                            setEditBook({ ...editBook, author: e.target.value })
                          }
                          className="w-full bg-white/20 border border-white/30 text-white rounded-lg px-3 py-2"
                        />
                      ) : (
                        b.author
                      )}
                    </td>
                    <td className="p-4 text-gray-300">
                      {editingIndex === i ? (
                        <input
                          type="text"
                          value={editBook.isbn}
                          onChange={(e) =>
                            setEditBook({ ...editBook, isbn: e.target.value })
                          }
                          className="w-full bg-white/20 border border-white/30 text-white rounded-lg px-3 py-2"
                        />
                      ) : (
                        b.isbn
                      )}
                    </td>
                    <td className="p-4">
                      {editingIndex === i ? (
                        <input
                          type="number"
                          value={editBook.price}
                          onChange={(e) =>
                            setEditBook({ ...editBook, price: e.target.value })
                          }
                          className="w-28 bg-white/20 border border-white/30 text-white rounded-lg px-3 py-2"
                        />
                      ) : (
                        `$${b.price}`
                      )}
                    </td>
                    <td className="p-4">
                      <span
                        className={`px-3 py-1.5 rounded-full text-sm font-medium ${
                          b.rented
                            ? "bg-red-500/30 text-red-300 border border-red-400/50"
                            : "bg-emerald-500/30 text-emerald-300 border border-emerald-400/50"
                        }`}
                      >
                        {b.rented ? "📖 Rented" : "📚 Available"}
                      </span>
                    </td>
                    <td className="p-4 flex gap-2">
                      {editingIndex === i ? (
                        <>
                          <button
                            onClick={saveEditBook}
                            className="px-3 py-1.5 bg-emerald-500 hover:bg-emerald-600 text-white rounded-lg font-medium transition"
                          >
                            Save
                          </button>
                          <button
                            onClick={cancelEdit}
                            className="px-3 py-1.5 bg-gray-500 hover:bg-gray-600 text-white rounded-lg font-medium transition"
                          >
                            Cancel
                          </button>
                        </>
                      ) : (
                        <>
                          <button
                            onClick={() => toggleRental(i)}
                            className="px-3 py-1.5 bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white rounded-lg font-medium transition"
                          >
                            Toggle
                          </button>
                          <button
                            onClick={() => startEditBook(i)}
                            className="px-3 py-1.5 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-medium transition"
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => deleteBook(i)}
                            className="px-3 py-1.5 bg-red-500 hover:bg-red-600 text-white rounded-lg font-medium transition"
                          >
                            Delete
                          </button>
                        </>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* ================= ADD BOOK ================= */}
        <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl shadow-2xl p-6">
          <h2 className="text-2xl font-bold text-white mb-6 pb-3 border-b border-white/20">
            ➕ Add New Book
          </h2>
          <form
            onSubmit={addBook}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4"
          >
            <input
              placeholder="Book Title"
              className="bg-white/20 border border-white/30 text-white rounded-xl px-4 py-3 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              value={newBook.title}
              onChange={(e) =>
                setNewBook({ ...newBook, title: e.target.value })
              }
              required
            />
            <input
              placeholder="Author"
              className="bg-white/20 border border-white/30 text-white rounded-xl px-4 py-3 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              value={newBook.author}
              onChange={(e) =>
                setNewBook({ ...newBook, author: e.target.value })
              }
              required
            />
            <input
              placeholder="ISBN"
              className="bg-white/20 border border-white/30 text-white rounded-xl px-4 py-3 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              value={newBook.isbn}
              onChange={(e) =>
                setNewBook({ ...newBook, isbn: e.target.value })
              }
              required
            />
            <input
              type="number"
              placeholder="Price ($)"
              className="bg-white/20 border border-white/30 text-white rounded-xl px-4 py-3 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              value={newBook.price}
              onChange={(e) =>
                setNewBook({ ...newBook, price: e.target.value })
              }
              required
            />
            <button className="bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white font-bold rounded-xl px-4 py-3 transition transform hover:scale-105">
              Add Book
            </button>
          </form>
        </div>

        {/* ================= STATS ================= */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-xl p-5 text-center">
            <div className="text-3xl font-bold text-white">{users.length}</div>
            <div className="text-gray-300 mt-1">Total Users</div>
          </div>
          <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-xl p-5 text-center">
            <div className="text-3xl font-bold text-white">{books.length}</div>
            <div className="text-gray-300 mt-1">Total Books</div>
          </div>
          <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-xl p-5 text-center">
            <div className="text-3xl font-bold text-white">
              {books.filter((b) => b.rented).length}
            </div>
            <div className="text-gray-300 mt-1">Books Rented</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
