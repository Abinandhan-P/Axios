

import Button from 'react-bootstrap/Button';
import 'bootstrap/dist/css/bootstrap.min.css';
import { useEffect, useState } from 'react';
function Post() {
  //create state
  const[users , setUsers] = useState([]);

  //To add new data
  const [newId , setNewId] = useState("");
  const[newTitle,setNewTitle] = useState("");
  const[newBody,setNewody] = useState("");
  // create use effect 

  useEffect( () => {
    fetch('https://jsonplaceholder.typicode.com/posts')
    .then((response) => response.json())
    .then((data) =>setUsers(data))
  },[]
)

function addUser(){

const id = newId.trim();
const title = newTitle.trim();
const body = newBody.trim();

if(id && title && body){
  fetch('https://jsonplaceholder.typicode.com/posts' ,
    {
      method: "POST",
      body : JSON.stringify(
        {
          id,
          title,
          body
        },),
        headers:{
          "Content-Type":"application/json; charset=utf-8"
        }
    }
  )
  .then((response) => response.json())
  .then(data => {setUsers([...users,data])
    alert("User added sucessfully");
  
}
)
}
}

  return (
    <table className='table'>
      <thead>
        <tr>
          <th>Id</th>
          <th>title</th>
          <th>body</th>
        </tr>
      </thead>
      <tbody>
        {users.map((user) =>
          <tr key ={user.id}>
          <td>{user.id}</td>
          <td>{user.title}</td>
          <td>{user.body}</td>
          
        
          <td>
            <Button variant='info'>Edit</Button> <Button variant='danger'>Delete</Button>
          </td>

        </tr>
        )}
      
      </tbody>
      <tfoot>
        <tr>
          <td></td>
          <td><input type='text' placeholder='Enter your Id' value={newId}
          onChange={(e) =>
            setNewId(e.target.value)
          }
          /></td>
          <td><input type='email' placeholder='Enter your title' value={newTitle}
          onChange={(e) =>
            setNewTitle(e.target.value)
          }
          /></td>
          <td><input type='text' placeholder='Enter your body' value={newBody}
          onChange={(e) =>
            setNewody(e.target.value)
          }
          /></td>
          <td><Button variant='success' onClick={addUser}>AddUser</Button></td>
        </tr>
        </tfoot>    
    </table>
  );
}



export default Post
