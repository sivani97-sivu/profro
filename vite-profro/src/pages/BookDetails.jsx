import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";

const BookDetails = () => {
  const { id } = useParams();
  const user = JSON.parse(localStorage.getItem("user"));

  const [book, setBook] = useState(null);
  const [rentalDuration, setRentalDuration] = useState(7);
  const [isLiked, setIsLiked] = useState(false);
  const [isRented, setIsRented] = useState(false);

  useEffect(() => {
    fetchBook();
  }, []);

  const fetchBook = async () => {
    try {
      const res = await axios.get(`http://localhost:5000/api/books/${id}`);
      setBook(res.data);

      // Check if user has rented this book
      if (user && res.data.rentedBy?.includes(user._id)) {
        setIsRented(true);
      }

      // Check if user has liked this book
      if (user && res.data.likes?.includes(user._id)) {
        setIsLiked(true);
      }
    } catch (err) {
      console.error("Error fetching book:", err);
    }
  };

  const handleLike = async () => {
    if (!user) return alert("Login to like books");

    try {
      await axios.put(`http://localhost:5000/api/books/${id}/like`, {
        userId: user._id,
      });
      setIsLiked(!isLiked);
    } catch (err) {
      console.error("Error liking book:", err);
    }
  };

  const handleRent = async () => {
    if (!user) return alert("Login to rent books");
    if (isRented) return;

    try {
      await axios.put(`http://localhost:5000/api/books/${id}/rent`, {
        userId: user._id,
        duration: rentalDuration,
      });
      alert(`Book rented successfully! Duration: ${rentalDuration} days`);
      setIsRented(true);
    } catch (err) {
      console.error("Error renting book:", err);
    }
  };

  const handleReturn = async () => {
    if (!user) return;

    try {
      await axios.put(`http://localhost:5000/api/books/${id}/return`, {
        userId: user._id,
      });
      alert("Book returned successfully!");
      setIsRented(false);
    } catch (err) {
      console.error("Error returning book:", err);
    }
  };

  const handleShare = () => {
    navigator.clipboard.writeText(`Check out this book: ${book.title} by ${book.author}`);
    alert("Book link copied!");
  };

  if (!book) return <div className="text-center mt-10 text-white">Book not found</div>;

  return (
    <div 
      className="min-h-screen bg-cover bg-center bg-fixed flex justify-center items-center py-12 px-4"
      style={{
        backgroundImage: "url('https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=2070&q=80')"
      }}
    >
      <div className="absolute inset-0 bg-black/60"></div>

      <div className="relative z-10 bg-white/10 backdrop-blur-md border border-white/30 rounded-2xl shadow-2xl max-w-4xl w-full overflow-hidden animate-fadeIn">
        <div className="flex flex-col lg:flex-row">
          {/* Book Image */}
          <div className="lg:w-2/5 h-96 lg:h-auto overflow-hidden">
            <img 
              src={book.image} 
              alt={book.title} 
              className="w-full h-full object-cover hover:scale-105 transition duration-500" 
            />
          </div>

          {/* Book Details */}
          <div className="lg:w-3/5 p-8 text-white">
            <h1 className="text-4xl font-bold mb-2 text-white drop-shadow-lg">{book.title}</h1>
            <p className="text-xl text-gray-200 mb-4">by {book.author}</p>

            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="bg-white/10 p-4 rounded-lg">
                <p className="text-gray-300 text-sm">Year Published</p>
                <p className="text-lg font-semibold">{book.year}</p>
              </div>
              <div className="bg-white/10 p-4 rounded-lg">
                <p className="text-gray-300 text-sm">Genre</p>
                <p className="text-lg font-semibold">{book.genre}</p>
              </div>
              <div className="bg-white/10 p-4 rounded-lg">
                <p className="text-gray-300 text-sm">ISBN</p>
                <p className="text-lg font-semibold">{book.isbn}</p>
              </div>
              <div className="bg-white/10 p-4 rounded-lg">
                <p className="text-gray-300 text-sm">Pages</p>
                <p className="text-lg font-semibold">{book.pages || "N/A"}</p>
              </div>
            </div>

            <div className="mb-6">
              <h3 className="text-xl font-semibold mb-2">Description</h3>
              <p className="text-gray-200 leading-relaxed">
                {book.description || "No description available for this book."}
              </p>
            </div>

            <div className="mb-6">
              <div className={`inline-flex items-center px-4 py-2 rounded-full ${
                isRented ? 'bg-red-500/30 border border-red-400' : 'bg-emerald-500/30 border border-emerald-400'
              }`}>
                <span className={`w-2 h-2 rounded-full mr-2 ${isRented ? 'bg-red-400' : 'bg-emerald-400'}`}></span>
                <span className="font-semibold">
                  {isRented ? `Rented` : "Available for Rent"}
                </span>
              </div>
            </div>

            {!isRented && (
              <div className="mb-6">
                <label className="block text-gray-200 mb-2">Rental Duration</label>
                <div className="flex gap-2">
                  {[7, 14, 30].map(days => (
                    <button
                      key={days}
                      onClick={() => setRentalDuration(days)}
                      className={`px-4 py-2 rounded-lg ${
                        rentalDuration === days 
                          ? 'bg-emerald-600 text-white' 
                          : 'bg-white/20 text-gray-200 hover:bg-white/30'
                      }`}
                    >
                      {days} days
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="flex flex-wrap gap-4">
              <button 
                onClick={handleLike} 
                className="flex items-center gap-2 px-6 py-3 bg-white/20 hover:bg-white/30 rounded-xl transition"
              >
                <span>{isLiked ? "❤️" : "🤍"}</span>
                {isLiked ? "Liked" : "Like"}
              </button>

              {isRented ? (
                <button 
                  onClick={handleReturn}
                  className="px-6 py-3 bg-red-500 hover:bg-red-600 text-white rounded-xl font-semibold transition"
                >
                  Return Book
                </button>
              ) : (
                <button 
                  onClick={handleRent}
                  className="px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-semibold transition"
                >
                  Rent Book ({rentalDuration} days)
                </button>
              )}
              
              <button 
                onClick={handleShare} 
                className="flex items-center gap-2 px-6 py-3 bg-white/20 hover:bg-white/30 rounded-xl transition"
              >
                <span>🔗</span>
                Share
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookDetails;
