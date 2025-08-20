import { useEffect, useState } from "react";
import axios from "axios";
import BookCard from "../components/BookCard";

function Dashboard() {
  const [books, setBooks] = useState([]);
  const token = localStorage.getItem("token");
  const baseURL = import.meta.env.VITE_BASE_URL;

  // Default books if nothing comes from API
  const defaultBooks = [
    {
      _id: "1",
      title: "The Great Gatsby",
      author: "F. Scott Fitzgerald",
      condition: "Good",
      image: "https://via.placeholder.com/150?text=Gatsby",
    },
    {
      _id: "2",
      title: "To Kill a Mockingbird",
      author: "Harper Lee",
      condition: "Fair",
      image: "https://via.placeholder.com/150?text=Mockingbird",
    },
    {
      _id: "3",
      title: "1984",
      author: "George Orwell",
      condition: "Excellent",
      image: "https://via.placeholder.com/150?text=1984",
    },
  ];

  useEffect(() => {
    axios
      .get(`${baseURL}/api/books`)
      .then((res) => {
        if (res.data.length === 0) {
          setBooks(defaultBooks); // show defaults if API is empty
        } else {
          setBooks(res.data);
        }
      })
      .catch((err) => {
        console.error(err);
        setBooks(defaultBooks); // fallback in case of error
      });
  }, [baseURL]);

  const handleRequest = async (bookId) => {
    try {
      await axios.post(
        `${baseURL}/api/requests`,
        { bookId },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      alert("Request sent");
    } catch (err) {
      alert(err.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <div>
      <h2>All Books</h2>
      <div className="book-list">
        {books.length > 0 ? (
          books.map((b) => (
            <BookCard
              key={b._id}
              book={b}
              onRequest={token ? handleRequest : null}
            />
          ))
        ) : (
          <p>No books available right now.</p>
        )}
      </div>
    </div>
  );
}

export default Dashboard;