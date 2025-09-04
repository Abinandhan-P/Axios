import Button from 'react-bootstrap/Button';
import 'bootstrap/dist/css/bootstrap.min.css';
import { useEffect, useState } from 'react';
function Todos() {
  //create state
  const[todos , setTodos] = useState([]);

  //To add new data
  const [newId , setNewId] = useState("");
  const[newTitle,setNewTitle] = useState("");
  const[newCompleted,setNewCompleted] = useState("");
  // create use effect 

  useEffect( () => {
    fetch('https://jsonplaceholder.typicode.com/todos')
    .then((response) => response.json())
    .then((data) =>setTodos(data))
  },[]
)

function addUser(){

const id = newId.trim();
const title = newTitle.trim();
const completed = newCompleted.trim();

if(id && title && completed){
  fetch('https://jsonplaceholder.typicode.com/todos' ,
    {
      method: "POST",
      body : JSON.stringify(
        {
          id,
          title,
          completed
        },),
        headers:{
          "Content-Type":"application/json; charset=utf-8"
        }
    }
  )
  .then((response) => response.json())
  .then(data => {setTodos([...todos,data])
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
          <th>completed</th>
        </tr>
      </thead>
      <tbody>
        {todos.map((todos) =>
          <tr key ={todos.id}>
          <td>{todos.id}</td>
          <td>{todos.title}</td>
          <td>{todos.completed}</td>
          
        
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
          <td><input type='text' placeholder='Enter your body' value={newCompleted}
          onChange={(e) =>
            setNewCompleted(e.target.value)
          }
          /></td>
          <td><Button variant='success' onClick={addUser}>AddUser</Button></td>
        </tr>
        </tfoot>    
    </table>
  );
}



export default Todos
