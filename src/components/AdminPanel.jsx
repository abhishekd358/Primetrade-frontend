import React, { useEffect, useState } from "react";
import axios from "axios";

const AdminPanel = () => {
  const [blogs, setBlogs] = useState([]);
  const backendUrl = import.meta.env.VITE_BACKEND_URL //|| "http://localhost:5000"

  const fetchAllBlogs = async () => {
    try {
      const { data } = await axios.get(
        `${backendUrl}/api/admin/dashboard`,
        { withCredentials: true }
      );
      console.log(data)

      if (data.success) {
        setBlogs(data.blogData);
      }

    } catch (error) {
      alert(error.response?.data?.message || error.message);
    }
  };

  const handleDelete = async (blogId) => {
    try {
      const { data } = await axios.delete(
        `${backendUrl}/api/admin/dashboard/${blogId}`,
        { withCredentials: true }
      );

      alert(data.message);

      if (data.success) {
        fetchAllBlogs();  // refresh after delete
      }

    } catch (error) {
      alert(error.response?.data?.message || error.message);
    }
  };

  useEffect(() => {
    fetchAllBlogs();
  }, []);

  return (
    <div>
      <h2>Admin Panel - All Blog Data</h2>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Sr</th>
            <th>Name</th>
            <th>Email</th>
            <th>Title</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {blogs.map((blog, index) => (
            <tr key={blog._id}>
              <td>{index + 1}</td>
              <td>{blog.userId?.name}</td>
              <td>{blog.userId?.email}</td>
              <td>{blog.title}</td>
              <td>
                <button onClick={() => handleDelete(blog._id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}

          {blogs.length === 0 && (
            <tr>
              <td colSpan="5">No data available</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default AdminPanel;