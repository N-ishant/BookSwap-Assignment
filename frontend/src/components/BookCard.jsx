import "../styles/BookCard.css";

function BookCard({ book, onRequest }) {
  return (
    <div className="book-card">
      <img src={book.imageBase64} alt={book.title} />
      <h3>{book.title}</h3>
      <p>Author: {book.author}</p>
      <p>Condition: {book.condition}</p>
      <p>Owner: {book.owner.username}</p>
      {onRequest && (
        <button onClick={() => onRequest(book._id)}>Request</button>
      )}
    </div>
  );
}

export default BookCard;