import React, { useState, useEffect } from 'react'
import axios from 'axios'

function App() {
  const [formData, setFormData] = useState({
    name: '',
    lastName: '',
    address: '',
    state: 'India'
  });
  const [data, setdata] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchdata();
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };
 
  const handleSubmit = async (e) => {
    e.preventDefault();
  
      const response = await axios.post('http://localhost:3003/data', formData);
      console.log('Success:', response.data);
      alert('Registration successful!');
      setFormData({
        name: '',
        lastName: '',
        address: '',
        state: 'India'
      });
      fetchdata();
  
  };

  const fetchdata = async () => {
   
      setLoading(true);
      const response = await axios.get('http://localhost:3003/data');
      setdata(response.data);
      setError('');
   
      setLoading(false);
  
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
     
        await axios.delete(`http://localhost:3003/data/${id}`);
        alert('User deleted successfully!');
        fetchdata();
      
    }
  };

  return (
    <div style={{padding: '20px'}}>
      <h1>User Registration System</h1>

      <div style={{marginBottom: '30px', border: '1px solid #ddd', padding: '20px', borderRadius: '5px'}}>
        <h2>Registration Form</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group col-md-6">
              <label htmlFor="inputEmail4">Name</label>
              <input type="text" className="form-control" id="inputEmail4" placeholder="Name" name="name" value={formData.name} onChange={handleChange} required/>
            </div>
            <div className="form-group col-md-6">
              <label htmlFor="lastName">Last Name</label>
              <input type="text" className="form-control" id="inputPassword4" placeholder="Last Name" name="lastName" value={formData.lastName} onChange={handleChange} required/>
            </div>
          </div>
          <div className="form-group">
            <label htmlFor="inputAddress">Address</label>
            <input type="text" className="form-control" id="inputAddress" placeholder="1234 Main St" name="address" value={formData.address} onChange={handleChange} required/>
          </div>
         
          <div className="form-row">
            <div className="form-group col-md-4">
              <label htmlFor="inputState">State</label>
              <select id="inputState" className="form-control" name="state" value={formData.state} onChange={handleChange}>
                <option value="India">India</option>
                <option value="Pak">Pak</option>
                <option value="AUs">AUs</option>
              </select>
            </div>
          </div>
          
          <button type="submit" className="btn btn-primary">Registration</button>
        </form>
      </div>

      <div style={{border: '1px solid #ddd', padding: '20px', borderRadius: '5px'}}>
        <h2>Registered data</h2>
        {error && <p style={{color: 'red'}}>{error}</p>}
        {loading ? (
          <p>Loading...</p>
        ) : (
          <table className="table table-striped" style={{marginTop: '20px'}}>
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Last Name</th>
                <th>Address</th>
                <th>State</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {data.length > 0 ? (
                data.map((user) => (
                  <tr key={user.id}>
                    <td>{user.id}</td>
                    <td>{user.name}</td>
                    <td>{user.lastName}</td>
                    <td>{user.address}</td>
                    <td>{user.state}</td>
                    <td>
                      <button 
                        className="btn btn-danger btn-sm" 
                        onClick={() => handleDelete(user.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" style={{textAlign: 'center'}}>No data found</td>
                </tr>
              )}
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}

export default App