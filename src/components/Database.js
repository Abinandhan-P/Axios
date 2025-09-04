import Button from 'react-bootstrap/Button';
import 'bootstrap/dist/css/bootstrap.min.css';
import { useEffect, useState } from 'react';

function Database() {
  // create state
  const [users, setUsers] = useState([]);

  // form states
  const [newName, setNewName] = useState("");
  const [newAge, setNewAge] = useState("");
  const [newCity, setNewCity] = useState("");

  // to edit
  const [editingId, setEditingId] = useState(null);

  // fetch data
  useEffect(() => {
    fetch('http://localhost:3001/Users')
      .then((response) => response.json())
      .then((data) => setUsers(data));
  }, []);

  // add new user
  function addUser() {
    const name = newName.trim();
    const age = newAge.trim();
    const city = newCity.trim();

    if (name && age && city) {
      fetch('http://localhost:3001/Users', {
        method: "POST",
        body: JSON.stringify({ name, age, city }),
        headers: { "Content-Type": "application/json; charset=utf-8" }
      })
        .then((response) => response.json())
        .then(data => {
          setUsers([...users, { ...data, id: users.length + 1 }]); // temp id
          alert("User added successfully!");
          setNewName("");
          setNewAge("");
          setNewCity("");
        });
    }
  }

  // fill form for editing
  function startEdit(user) {
    setEditingId(user.id);
    setNewName(user.name || "");
    setNewAge(user.age || "");
    setNewCity(user.city || "");
  }

  // update user
  function updateUser() {
    const name = newName.trim();
    const age = newAge.trim();
    const city = newCity.trim();

    if (!editingId || !name || !age || !city) return;

    fetch(`http://localhost:3001/Users/${editingId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify({ name, age, city })
    })
      .then((response) => response.json())
      .then(() => {
        setUsers((prev) =>
          prev.map((u) =>
            u.id === editingId ? { ...u, name, age, city } : u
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
    setNewAge("");
    setNewCity("");
  }


  // delete user
  function deleteUser(id) {
    if(!window.confirm("Do you want to delete?")) return;
    fetch(`http://localhost:3001/Users/${id}`,{method:"DELETE"})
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
          <th>Age</th>
          <th>City</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        {users.map((user) =>
          <tr key={user.id}>
            <td>{user.id}</td>
            <td>{user.name}</td>
            <td>{user.age}</td>
            <td>{user.city}</td>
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
            <input type='Number' placeholder='Enter Age' value={newAge}
              onChange={(e) => setNewAge(e.target.value)} />
          </td>
          <td>
            <input type='text' placeholder='Enter City' value={newCity}
              onChange={(e) => setNewCity(e.target.value)} />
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

export default Database;
