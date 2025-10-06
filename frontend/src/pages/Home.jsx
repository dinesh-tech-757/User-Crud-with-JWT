import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const getUser = import.meta.env.VITE_GETUSER_API;
const addUser = import.meta.env.VITE_ADDUSER_API;
const updateUser = import.meta.env.VITE_UPDATEUSER_API;
const deleteUser = import.meta.env.VITE_DELETEUSER_API;

const Home = () => {
  const [user, setUser] = useState({ userName: "", userAge: "" });
  const [users, setUsers] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editId, setEditId] = useState(null);
  const nav = useNavigate();

  // Fetch all users
  const fetchUsers = async () => {
    try {
      const res = await axios.get(getUser);
      setUsers(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      nav("/");
    } else {
      fetchUsers();
    }
  }, [nav]);

  // Handle Add or Update
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user.userName || !user.userAge) {
      alert("Enter all fields");
      return;
    }

    try {
      if (isEditing) {
        await axios.put(`${updateUser}/${editId}`, user);
        alert("User updated successfully");
      } else {
        await axios.post(addUser, user);
        alert("User added successfully");
      }

      fetchUsers();
      setUser({ userName: "", userAge: "" });
      setShowForm(false);
      setIsEditing(false);
      setEditId(null);
    } catch (error) {
      console.error(error.message);
    }
  };

  // Handle Delete
  const handleDelete = async (id) => {
    if (confirm("Are you sure you want to delete this user?")) {
      try {
        await axios.delete(`${deleteUser}/${id}`);
        alert("User deleted successfully");
        fetchUsers();
      } catch (error) {
        console.error(error.message);
      }
    }
  };

  // Handle Edit
  const handleEdit = (item) => {
    setUser({ userName: item.userName, userAge: item.userAge });
    setShowForm(true);
    setIsEditing(true);
    setEditId(item._id);
  };

  // Handle Logout
  const handleLogout = () => {
    localStorage.removeItem("token");
    nav("/");
  };

  return (
    <>
      <div className="text-center py-6">
        <h1 className="text-3xl font-bold text-gray-700">User Details</h1>
        <button
          onClick={handleLogout}
          className="bg-red-500 hover:bg-red-600 text-white font-semibold px-4 py-2 rounded-lg mt-3 transition"
        >
          Logout
        </button>
      </div>

      {/* Table Section */}
      <div className="flex justify-center">
        <table className="table-auto border-collapse border border-gray-300 shadow-lg rounded-xl overflow-hidden w-2/3">
          <thead className="bg-blue-200 text-gray-700">
            <tr>
              <th className="px-4 py-2 border border-gray-300">Name</th>
              <th className="px-4 py-2 border border-gray-300">Age</th>
              <th className="px-4 py-2 border border-gray-300">Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.length === 0 ? (
              <tr>
                <td
                  colSpan="3"
                  className="text-center py-4 text-gray-500 italic"
                >
                  No users added yet
                </td>
              </tr>
            ) : (
              users.map((item, i) => (
                <tr key={i} className="hover:bg-gray-100">
                  <td className="px-4 py-2 border border-gray-300">
                    {item.userName}
                  </td>
                  <td className="px-4 py-2 border border-gray-300">
                    {item.userAge}
                  </td>
                  <td className="px-4 py-2 border border-gray-300 text-center space-x-2">
                    <button
                      onClick={() => handleEdit(item)}
                      className="bg-yellow-400 hover:bg-yellow-500 text-white font-semibold py-1 px-3 rounded-lg transition"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(item._id)}
                      className="bg-red-500 hover:bg-red-600 text-white font-semibold py-1 px-3 rounded-lg transition"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <hr className="my-8" />

      {/* Add User Button */}
      <div className="flex justify-center">
        {!showForm && (
          <button
            onClick={() => {
              setShowForm(true);
              setUser({ userName: "", userAge: "" });
              setIsEditing(false);
            }}
            className="bg-green-500 hover:bg-green-600 text-white font-semibold px-6 py-2 rounded-xl transition"
          >
            Add User
          </button>
        )}
      </div>

      {/* Centered Modal Form */}
      {showForm && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40 backdrop-blur-sm z-50">
          <div className="bg-white shadow-2xl rounded-2xl p-8 w-full max-w-md relative">
            <h2 className="text-2xl font-bold text-center mb-6 text-gray-700">
              {isEditing ? "Edit User" : "Add User"}
            </h2>

            <form onSubmit={handleSubmit} className="flex flex-col space-y-4">
              <input
                type="text"
                placeholder="Enter Name"
                value={user.userName}
                onChange={(e) =>
                  setUser({ ...user, userName: e.target.value })
                }
                className="p-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
              <input
                type="text"
                placeholder="Enter Age"
                value={user.userAge}
                onChange={(e) => setUser({ ...user, userAge: e.target.value })}
                className="p-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
              />

              <div className="flex justify-between mt-4">
                <button
                  type="submit"
                  className={`${
                    isEditing
                      ? "bg-yellow-500 hover:bg-yellow-600"
                      : "bg-blue-500 hover:bg-blue-600"
                  } text-white font-semibold py-2 px-6 rounded-xl transition`}
                >
                  {isEditing ? "Update" : "Submit"}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowForm(false);
                    setIsEditing(false);
                    setUser({ userName: "", userAge: "" });
                  }}
                  className="bg-red-500 hover:bg-red-600 text-white font-semibold py-2 px-6 rounded-xl transition"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default Home;
