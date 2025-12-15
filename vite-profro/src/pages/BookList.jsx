import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";

const BookList = () => {
  const [books, setBooks] = useState([]);
  const [rentals, setRentals] = useState([]);
  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    fetchBooks();
  }, []);

  const fetchBooks = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/books");
      setBooks(res.data);

      // Get user rentals if user is logged in
      if (user) {
        const rentedBooks = res.data.filter(book =>
          book.rentedBy?.includes(user._id)
        ).map(book => book._id);
        setRentals(rentedBooks);
      }
    } catch (err) {
      console.error("Error fetching books:", err);
    }
  };

  return (
    <div
      className="min-h-screen py-10 bg-cover bg-center"
      style={{ 
        backgroundImage: "url('https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=2070&q=80')"
      }}
    >
      <div className="bg-black/40 min-h-screen">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl text-emerald-100 mb-6">All Books</h1>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {books.map((book) => {
              const isRented = rentals.includes(book._id);
              return (
                <div key={book._id} className="bg-white rounded-xl shadow-lg">

                  <img src={book.image} className="w-full h-64 object-cover" />

                  <div className="p-4">
                    <h2 className="font-bold text-lg">{book.title}</h2>
                    <p>{book.author}</p>

                    <Link
                      to={`/books/${book._id}`}
                      className="block mt-3 font-bold text-emerald-700"
                    >
                      View →
                    </Link>

                    <p className={`mt-2 font-bold ${isRented ? "text-red-500" : "text-green-500"}`}>
                      {isRented ? "Rented" : "Available"}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookList;
