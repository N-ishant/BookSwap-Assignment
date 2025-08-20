import "../styles/RequestCard.css";

function RequestCard({ request, onUpdate }) {
  return (
    <div className="request-card">
      <h3>{request.book.title}</h3>
      <p>Status: {request.status}</p>
      {onUpdate && (
        <div>
          <button onClick={() => onUpdate(request._id, "accepted")}>
            Accept
          </button>
          <button onClick={() => onUpdate(request._id, "declined")}>
            Decline
          </button>
        </div>
      )}
    </div>
  );
}

export default RequestCard;