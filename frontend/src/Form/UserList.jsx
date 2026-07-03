import React, { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import EditUser from "./EditUser";

const UserList = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchUsers = async () => {
    try {
      setLoading(true);

      const { data } = await axios.get("http://localhost:8080/api/users");

      setUsers(data);
    } catch (error) {
      console.error(error);

      toast.error(error.response?.data?.message || "Failed to fetch users");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this user?",
    );

    if (!confirmDelete) return;

    try {
      await axios.delete(`http://localhost:8080/api/users/${id}`);

      toast.success("User Deleted Successfully");

      fetchUsers();
    } catch (error) {
      console.error(error);

      toast.error(error.response?.data?.message || "Error deleting user");
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  if (loading) {
    return <h2>Loading Users...</h2>;
  }

  return (
    <div style={{ marginTop: "30px" }}>
      <h2>User List</h2>

      {users.length === 0 ? (
        <h3>No Users Found</h3>
      ) : (
        users.map((user) => (
          <div
            key={user._id}
            style={{
              border: "1px solid #ccc",
              borderRadius: "8px",
              padding: "15px",
              marginBottom: "15px",
            }}
          >
            <h3>{user.username}</h3>

            <p>
              <strong>Email:</strong> {user.email}
            </p>

            <p>
              <strong>Terms Accepted:</strong> {user.agreeTerms ? "Yes" : "No"}
            </p>

            <EditUser user={user} fetchUsers={fetchUsers} />

            <br />

            <button onClick={() => handleDelete(user._id)}>Delete</button>
          </div>
        ))
      )}
    </div>
  );
};

export default UserList;