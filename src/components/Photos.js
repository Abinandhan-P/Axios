
import Button from 'react-bootstrap/Button';
import 'bootstrap/dist/css/bootstrap.min.css';
import { useEffect, useState } from 'react';
function Photos() {
  //create state
  const[users , setUsers] = useState([]);
  // create use effect 
  useEffect( () => {
    fetch('https://jsonplaceholder.typicode.com/photos')
    .then((response) => response.json())
    .then((data) =>setUsers(data))
  },[]
)


  return (
    <table className='table'>
      <thead>
        <tr>
          <th>AlbumId</th>
          <th>Id</th>
          <th>Title</th>
          <th>Url</th>
          <th>Thumbnail</th>
        </tr>
      </thead>
      <tbody>
        {users.map((user) =>
          <tr key ={user.id}>
          <td>{user.id}</td>
          <td>{user.title}</td>
          <td>{user.url}</td>
          <td>{user.thumbnailUrl}</td>
          <td>
            <Button variant='info'>Edit</Button>  <Button variant='danger'>Delete</Button>
          </td>

        </tr>
        )}
      
      </tbody>
    </table>
  );
}

export default Photos;
