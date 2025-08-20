import { useEffect, useState } from "react";
import axios from "axios";
import RequestCard from "../components/RequestCard";

function Requests() {
  const [requests, setRequests] = useState([]);
  const token = localStorage.getItem("token");
  const baseURL = import.meta.env.VITE_BASE_URL;

  const fetchRequests = () => {
    axios
      .get(`${baseURL}/api/requests`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => setRequests(res.data))
      .catch((err) => console.error(err));
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  const handleUpdate = async (id, status) => {
    try {
      await axios.put(
        `${baseURL}/api/requests`,
        { requestId: id, status },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      fetchRequests();
    } catch (err) {
      alert(err.response.data.message);
    }
  };

  return (
    <div>
      <h2>My Requests</h2>
      {requests.map((r) => (
        <RequestCard key={r._id} request={r} onUpdate={handleUpdate} />
      ))}
    </div>
  );
}

export default Requests;