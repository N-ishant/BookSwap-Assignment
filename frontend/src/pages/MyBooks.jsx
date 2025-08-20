import { useState } from "react";
import axios from "axios";

function MyBooks() {
  const [form, setForm] = useState({ title: "", author: "", condition: "" });
  const [file, setFile] = useState(null);
  const token = localStorage.getItem("token");
  const baseURL = import.meta.env.VITE_BASE_URL;

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });
  const handleFile = (e) => setFile(e.target.files[0]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = new FormData();
    data.append("title", form.title);
    data.append("author", form.author);
    data.append("condition", form.condition);
    if (file) data.append("image", file);

    try {
      await axios.post(`${baseURL}/api/books`, data, {
        headers: { Authorization: `Bearer ${token}` },
      });
      alert("Book added");
    } catch (err) {
      alert(err.response.data.message);
    }
  };

  return (
    <div>
      <h2>Add a Book</h2>
      <form onSubmit={handleSubmit} className="book-form">
        <input name="title" placeholder="Title" onChange={handleChange} />
        <input name="author" placeholder="Author" onChange={handleChange} />
        <input
          name="condition"
          placeholder="Condition"
          onChange={handleChange}
        />
        <input type="file" onChange={handleFile} />
        <button type="submit">Add Book</button>
      </form>
    </div>
  );
}

export default MyBooks;