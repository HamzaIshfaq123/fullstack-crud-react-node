import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min'; 

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFacebook } from '@fortawesome/free-brands-svg-icons'
import { faEdit } from '@fortawesome/free-solid-svg-icons';
import { faTrash } from '@fortawesome/free-solid-svg-icons';


import 'bootstrap/dist/css/bootstrap.css';
import { useEffect } from 'react';
// Put any other imports below so that CSS from your
// components takes precedence over default styles.

function App() {
  const [message, setMessage] = useState({users: []})

  const [selectedUserId, setSelectedUserId] = useState(null);

  const [deleteUserId, setDeleteUserId] = useState(null);

  const handleEditClick = (user) => {
  setSelectedUserId(user); // store clicked user's ID
  // console.log("Selected User ID:", id); // just to verify

  // Open the Bootstrap modal manually
  // const modal = new bootstrap.Modal(document.getElementById('exampleModal'));
  // modal.show();
};


  const [formData, setFormData] = useState({
    name: "",
    password: "",
    verification_code: "",
  });

  const [updateformData, setUpdateFormData] = useState({
    name: "",
    password: "",
    verification_code: "",
  });

  function handleChange(e) {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  }

  function handleUpdateChange(e) {
    console.log(selectedUserId.id);
    
    setSelectedUserId({ ...selectedUserId, [e.target.name]: e.target.value });
  }

  async function createUser(e) {
    e.preventDefault(); // prevent form reload

    console.log("Form Data:", formData);

    try {
      const response = await fetch("http://localhost:8000/create-user", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData), // ✅ send data as JSON
      });

      const result = await response.json();
      console.log("Server Response:", result);
    } catch (error) {
      console.error("Error creating user:", error);
    }
  }

  async function deleteUser(id){
    // setDeleteUserId(id);
    console.log("selected element to be del is: ", id);
    try{
      const response = await fetch(`http://localhost:8000/delete-user/${id}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        // body: JSON.stringify(updateformData), // ✅ send data as JSON
      });

      const result = await response.json();
      console.log("Server Response:", result);
    } catch (error) {
      console.error("Error deleting user:", error);
    }
    
  }

  async function updateUser(e) {
    e.preventDefault(); // prevent form reload

    console.log("Form Data:", updateformData);

    try {
      console.log("just before fetch api", selectedUserId)
      const response = await fetch(`http://localhost:8000/update-user/${selectedUserId.id}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(selectedUserId), // ✅ send data as JSON
      });

      const result = await response.json();
      console.log("Server Response:", result);
    } catch (error) {
      console.error("Error creating user:", error);
    }
  }

  async function helloApi(){
    console.log("api function called")
    try{
      const response = await fetch('http://localhost:8000/users');
      if(!response.ok){
        throw new Error("Http error");
      }
      const data = await response.json()
      setMessage(data)
      console.log(data)
    }catch(error){
      console.log("error: ", error)
    }
    // console.log(data)
  }
  useEffect(() => {
    helloApi()
  
    
  }, [])
  

  
    // helloApi()

  return (
    <>
      <div>
        {/* <button onClick={helloApi}>Call Hello Api</button> */}
        <div style={{ padding: "20px" }}>
      <h1>Create User</h1>

      <form onSubmit={createUser}>
        <input
          type="text"
          name="name"
          placeholder="Enter name"
          value={formData.name}
          onChange={handleChange}
        />
        <input
          type="password"
          name="password"
          placeholder="Enter password"
          value={formData.password}
          onChange={handleChange}
        />
        <input
          type="text"
          name="verification_code"
          placeholder="Enter verification code"
          value={formData.verification_code}
          onChange={handleChange}
        />
        <input type="submit" value="Submit" />
      </form>
    </div>
    </div>

    <table>
  <thead>
    <tr>
      <th>Name</th>
      <th>Password</th>
      <th>Verification Code</th>
      <th>Options</th>
    </tr>
  </thead>
  <tbody>
    {message.users.map(user => (
      <tr key={user.id}>
        <td>{user.name}</td>
        <td>{user.password}</td> 
        <td>{user.verification_code}</td>
        <td><FontAwesomeIcon onClick={()=>{handleEditClick(user)}} icon={faEdit} data-bs-toggle="modal"
  data-bs-target="#exampleModal" style={{ cursor: 'pointer' }} /><FontAwesomeIcon icon={faTrash} onClick={()=>{deleteUser(user.id)}} className="text-danger"
        style={{ cursor: 'pointer' }}/></td>
        
      </tr>
    ))}
  </tbody>
</table>
   {/* <ul>
  {message.users.map(user => (
    <tr key={user.id}>
      {user.name} — {user.verification_code}
    </tr>
  ))}
</ul> */}





    {/* Modal starts*/}
   


{/* <button
  type="button"
  className="btn btn-primary"
  data-bs-toggle="modal"
  data-bs-target="#exampleModal"
>
  Launch demo modal
</button> */}

<div
  className="modal fade"
  id="exampleModal"
  tabIndex="-1"
  aria-labelledby="exampleModalLabel"
  aria-hidden="true"
>
  <div className="modal-dialog">
    <div className="modal-content">
      <div className="modal-header">
        <h5 className="modal-title" id="exampleModalLabel">
          Edit User
        </h5>
        <button
          type="button"
          className="btn-close"
          data-bs-dismiss="modal"
          aria-label="Close"
        ></button>
      </div>
      <div className="modal-body">
        <form onSubmit={updateUser} action="" method="post">
          <input
          type="text"
          name="name"
          placeholder="Enter name"
          value={selectedUserId?.name || ""}
          onChange={handleUpdateChange}
        />
        <input
          type="password"
          name="password"
          placeholder="Enter password"
          value={selectedUserId?.password || ""}
          onChange={handleUpdateChange}
        />
        <input
          type="text"
          name="verification_code"
          placeholder="Enter verification code"
          value={selectedUserId?.verification_code || ""}
          onChange={handleUpdateChange}
        />
        <input type="submit" data-bs-dismiss="modal" value="Submit" />
        </form>
      </div>
      {/* <div className="modal-footer">
        <button
          type="button"
          className="btn btn-secondary"
          data-bs-dismiss="modal"
          >
          Close
        </button>
        <button type="button" className="btn btn-primary">
          Save changes
        </button>
      </div> */}
    </div>
  </div>
</div>

    </>
  )
}

    

  

export default App
