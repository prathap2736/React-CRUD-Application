import React, { useState } from 'react'
import "./App.css";
import { v4 as uuid } from 'uuid'; /// empty id generated import the uuid website create uuid 

const App = () => {
  const [users, setUsers] = useState([]);

  const [buttonState, setButtonState] = useState("add");

  const [userInfo, setUserInfo] = useState({
    id: uuid(),
    name: "",
    age: "",
    email: "",
    phone: "",
  });


  const handleChange = (e) => {  // function create 
    const { name, value } = e.target;
    setUserInfo((currInfo) => {
      return {
        ...currInfo,
        [name]: value,
      };
    });
  };

  const addData = () => {  // add the value
    setUsers((currUsers) => [...currUsers, userInfo]);
    setUserInfo({
      id: uuid(),
      name: "",
      age: "",
      email: "",
      phone: "",
    });
  };

  const deleteData = (id) => { // delete the value
    setUsers((currUsers) => {
      return currUsers.filter((user) => {
        return user.id !== id;
      })
    })
  }

  const startEditing = (user) => {
    setUserInfo(user);
    setButtonState("edit");
  }

  const cancelEditing = () => {
    setUserInfo({
      id: uuid(),
      name: "",
      age: "",
      email: "",
      phone: "",
    });
    setButtonState("add");
  }

  const updatederData = () => {
  setUsers((currUsers) => {
    return currUsers.map((user) => {
      if (user.id === userInfo.id) {
        return userInfo; 
      }
      return user;
    });
  });
  cancelEditing();
  };

  return (
    <>
      <div className="container">
        <div className="form">
          <input type="text" placeholder='Enter your name' value={userInfo.name} name='name' onChange={handleChange} />
          <br />
          <input type="number" placeholder='Enter your age' value={userInfo.age} name='age' onChange={handleChange} />
          <br />
          <input type="email" placeholder='Enter your email' value={userInfo.email} name='email' onChange={handleChange} />
          <br />
          <input type="number" placeholder='Enter your phone' value={userInfo.phone} name='phone' onChange={handleChange} />
          <br />
          {
            buttonState === "add" ? (<button onClick={addData}>Add</button>)
              : (
                <div className='buttonupdcan'>
                  <button onClick={updatederData}>update</button>
                  <button onClick={cancelEditing}>Cancel</button>
                </div>
              )
          }
        </div>
        <div className="datatable">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Age</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => {
                return (
                  <tr key={user.id}>
                    <td>{user.name}</td>
                    <td>{user.age}</td>
                    <td>{user.email}</td>
                    <td>{user.phone}</td>
                    <td>
                      <button onClick={() => startEditing(user)} className='btn'>Edit</button>
                      <button onClick={() => deleteData(user.id)} className='btn1'>Delete</button>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
    </>
  )
}

export default App