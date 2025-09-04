import Button from 'react-bootstrap/Button';
import 'bootstrap/dist/css/bootstrap.min.css';
import { useEffect, useState } from 'react';

function User() {
  // create state
  const [users, setUsers] = useState([]);

  // form states
  const [newName, setNewName] = useState("");
  const [newEmail, setNewEmail] = useState("");
  const [newWebsite, setNewWebsite] = useState("");

  // to edit
  const [editingId, setEditingId] = useState(null);

  // fetch data
  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then((response) => response.json())
      .then((data) => setUsers(data));
  }, []);

  // add new user
  function addUser() {
    const name = newName.trim();
    const email = newEmail.trim();
    const website = newWebsite.trim();

    if (name && email && website) {
      fetch('https://jsonplaceholder.typicode.com/users', {
        method: "POST",
        body: JSON.stringify({ name, email, website }),
        headers: { "Content-Type": "application/json; charset=utf-8" }
      })
        .then((response) => response.json())
        .then(data => {
          setUsers([...users, { ...data, id: users.length + 1 }]); // temp id
          alert("User added successfully!");
          setNewName("");
          setNewEmail("");
          setNewWebsite("");
        });
    }
  }

  // fill form for editing
  function startEdit(user) {
    setEditingId(user.id);
    setNewName(user.name || "");
    setNewEmail(user.email || "");
    setNewWebsite(user.website || "");
  }

  // update user
  function updateUser() {
    const name = newName.trim();
    const email = newEmail.trim();
    const website = newWebsite.trim();

    if (!editingId || !name || !email || !website) return;

    fetch(`https://jsonplaceholder.typicode.com/users/${editingId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify({ name, email, website })
    })
      .then((response) => response.json())
      .then(() => {
        setUsers((prev) =>
          prev.map((u) =>
            u.id === editingId ? { ...u, name, email, website } : u
          )
        );
        alert("User updated successfully!");
        cancelEdit();
      })
      .catch(() => alert("Update failed..!"));
  }

  // cancel edit mode
  function cancelEdit() {
    setEditingId(null);
    setNewName("");
    setNewEmail("");
    setNewWebsite("");
  }


  // delete user
  function deleteUser(id) {
    if(!window.confirm("Do you want to delete?")) return;
    fetch(`https://jsonplaceholder.typicode.com/users/${id}`,{method:"DELETE"})
    .then(() =>{
      setUsers((prev) => prev.filter((u) => u.id !==id))
      alert("User Deleted Sucessfully")
    }).catch(() =>alert("user delete failed Sucessfully"))

  }

  return (
    <table className='table'>
      <thead>
        <tr>
          <th>Id</th>
          <th>Name</th>
          <th>Email</th>
          <th>Website</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        {users.map((user) =>
          <tr key={user.id}>
            <td>{user.id}</td>
            <td>{user.name}</td>
            <td>{user.email}</td>
            <td>{user.website}</td>
            <td>
              <Button variant='info' size="sm" onClick={() => startEdit(user)}>Edit</Button>{' '}
              <Button variant='danger' size="sm" onClick={() => deleteUser(user.id)}>Delete</Button>
            </td>
          </tr>
        )}
      </tbody>
      <tfoot>
        <tr>
          <td></td>
          <td>
            <input type='text' placeholder='Enter name' value={newName}
              onChange={(e) => setNewName(e.target.value)} />
          </td>
          <td>
            <input type='email' placeholder='Enter email' value={newEmail}
              onChange={(e) => setNewEmail(e.target.value)} />
          </td>
          <td>
            <input type='text' placeholder='Enter website' value={newWebsite}
              onChange={(e) => setNewWebsite(e.target.value)} />
          </td>
          <td>
            {editingId ? (
              <>
                <Button variant='warning' size="sm" onClick={updateUser}>Update</Button>{' '}
                <Button variant='secondary' size="sm" onClick={cancelEdit}>Cancel</Button>
              </>
            ) : (
              <Button variant='success' size="sm" onClick={addUser}>Add User</Button>
            )}
          </td>
        </tr>
      </tfoot>
    </table>
  );
}

export default User;
