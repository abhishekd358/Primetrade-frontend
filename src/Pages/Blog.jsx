import React, { useEffect, useState } from "react";
import axios from "axios";

const Blog = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [todos, setTodos] = useState([]);
  const [editId, setEditId] = useState(null);
  const backendUrl = import.meta.env.Render_BACKEND_URL || "http://localhost:5000"


// api call

// fetch blog
const fetchBlog = async()=>{
  try{
  const {data} = await axios.get(`${backendUrl}/api/user/blog/`,{ withCredentials: true });
  // console.log(data.blogData)
  if(data.success){
    setTodos(data.blogData)
  }
  
  }catch(error){
    console.log(error)
    alert(error.response?.data?.message || error.message);
  }
}

useEffect(() => {
  fetchBlog()
}, [])



// ddelete

  const deleteBlog = async(blogId)=>{
  try{
  const {data} = await axios.delete(`${backendUrl}/api/user/blog/${blogId}`,{ withCredentials: true });
  // console.log(data.blogData)
  alert(data.message)
  if(data.success){
    fetchBlog()
  }
  
  }catch(error){
    console.log(error)
    alert(error.response?.data?.message || error.message);
  }
}


// add blog
  const addBlog = async()=>{
  try{
  const {data} = await axios.post(`${backendUrl}/api/user/blog/`,{title, description},{ withCredentials: true });
  console.log(data)
  alert(data.message)

  if (data.success) {
  setTitle("")
  setDescription("")
  fetchBlog()
}
  
  }catch(error){
    console.log(error)
    alert(error.response?.data?.message || error.message);
  }
}

// update blog
const updateBlog= async()=>{
  try{
  const {data} = await axios.put(`${backendUrl}/api/user/blog/`,{blogId:editId, title, description},{ withCredentials: true });
  console.log(data)
  alert(data.message)

  if (data.success) {
      setEditId(null);
      setTitle("");
      setDescription("");
      fetchBlog()
    }
  
  }catch(error){
    console.log(error)
    alert(error.response?.data?.message || error.message);
  }
  
}

  // handle edit and update
  const handleAddOrUpdate = async() => {
   
    if (!title.trim() || !description.trim()) return;

    if (editId) {
      await updateBlog()
    } else {
      await addBlog()
    }
  };

  const handleDelete = (_id) => {
    deleteBlog(_id)
    setTodos(todos.filter((todo) => todo._id !== _id));
  };

  const handleEdit = async(_id) => {
    const selected = todos.find((todo) => todo._id === _id);
    setTitle(selected.title);
    setDescription(selected.description);
    setEditId(_id);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "60px" }}>
      <h2>Publish Some Creative Blog</h2>

      <div>
        <input
          type="text"
          placeholder="Enter title..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <br /><br />

        <textarea
          placeholder="Enter description..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <br /><br />

        <button onClick={handleAddOrUpdate}>
          {editId ? "Update" : "Add"}
        </button>
      </div>

      <div>
        <h1>My Blog</h1>

        <table
          border="1"
          cellPadding="10"
          style={{ margin: "30px auto", borderCollapse: "collapse" }}
        >
          <thead>
            <tr>
              <th>Sr No</th>
              <th>Title</th>
              <th>Description</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {todos.map((todo, index) => (
              <tr key={todo._id}>
                <td>{index + 1}</td>
                <td>{todo.title}</td>
                <td>{todo.description}</td>
                <td>
                  <button onClick={() => handleEdit(todo._id)}>
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(todo._id)}
                    style={{ marginLeft: "5px" }}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}

            {todos.length === 0 && (
              <tr>
                <td colSpan="4">No blogs added yet</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Blog;