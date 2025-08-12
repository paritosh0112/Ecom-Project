import React, { useState } from 'react';

const Login = () => {
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState(''); // ✅ For error/success message
  const [msgColor, setMsgColor] = useState('red'); // ✅ To control color

  const handleSubmit = (e) => {
    e.preventDefault();

    if (name.trim() === '' || password.trim() === '') {
      setMessage('⚠️ All input fields are required!');
      setMsgColor('red');
    } else {
      const data = { name, password };
      console.log('>>>>>>', data);
      // localStorage.setItem('data', JSON.stringify(data));
      setMessage('✅ Login Successful!');
      setMsgColor('green');
    }
  };

  return (
    <>
      <h1 style={{ textAlign: 'center', color: 'blue' }}>Login</h1>
      <form
        onSubmit={handleSubmit}
        style={{
          display: 'flex',
          flexDirection: 'column',
          width: '300px',
          margin: '0 auto',
          padding: '20px',
          border: '1px solid #ccc',
          borderRadius: '8px',
          boxShadow: '0 0 10px rgba(0,0,0,0.1)',
        }}
      >
        <input
          type="text"
          placeholder="Enter name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{
            padding: '10px',
            marginBottom: '15px',
            borderRadius: '4px',
            border: '1px solid #ccc',
          }}
        />
        <input
          type="password"
          placeholder="Enter the password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{
            padding: '10px',
            marginBottom: '15px',
            borderRadius: '4px',
            border: '1px solid #ccc',
          }}
        />

        {/* ✅ Show message */}
        {message && (
          <p style={{ color: msgColor, textAlign: 'center', marginBottom: '10px' }}>
            {message}
          </p>
        )}

        <button
          type="submit"
          style={{
            padding: '10px',
            backgroundColor: 'blue',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
          }}
        >
          Login
        </button>
      </form>
    </>
  );
};

export default Login;
