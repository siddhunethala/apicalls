import { useState } from 'react'

function App() {
  const [name, setName] = useState('')
  const [age, setAge] = useState('')
  const [data, setData] = useState([]);
  const handleSubmit = () => {
    const newData = { name, age };
    setData([...data, newData]);
    setName('');
    setAge('');
  };
  return (
    <>
      <div className="App">
        <h1>React App</h1>
        <input type="text" placeholder="name" value={name} onChange={(e) => setName(e.target.value)} />
        <input type="text" placeholder="age" value={age} onChange={(e) => setAge(e.target.value)} />
        <button onClick={handleSubmit}>Submit</button>
      </div>
      <table border="1">
        <thead>
          <tr>
            <th>Name</th>
            <th>Age</th>
          </tr>
        </thead>
        <tbody>
          {data.map((item, index) => (
            <tr key={index}>
              <td>{item.name}</td>
              <td>{item.age}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  )
}

export default App
