import React, { useState } from 'react';

const Signup = () => {
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [errors, setErrors] = useState({}); // ✅ For storing validation errors
  const [successMsg, setSuccessMsg] = useState(''); // ✅ For success message

  const handleSubmit = (e) => {
    e.preventDefault();
    let validationErrors = {};

    // Validation checks
    if (!name.trim()) validationErrors.name = '⚠️ Name is required!';
    if (!password.trim()) validationErrors.password = '⚠️ Password is required!';
    if (!email.trim()) validationErrors.email = '⚠️ Email is required!';
    else if (!/\S+@\S+\.\S+/.test(email)) validationErrors.email = '⚠️ Enter a valid email!';
    if (!phone.trim()) validationErrors.phone = '⚠️ Phone number is required!';
    else if (!/^\d{10}$/.test(phone)) validationErrors.phone = '⚠️ Enter a valid 10-digit phone number!';

    setErrors(validationErrors);

    // If no errors, success
    if (Object.keys(validationErrors).length === 0) {
      const data = { name, password, email, phone };
      console.log('✅ Signup Data:', data);
      setSuccessMsg('🎉 Signup Successful!');
      
      // Clear form fields
      setName('');
      setPassword('');
      setEmail('');
      setPhone('');

      // Clear success message after 3 seconds
      setTimeout(() => setSuccessMsg(''), 3000);
    } else {
      setSuccessMsg('');
    }
  };

  return (
    <>
      <h1 style={{ textAlign: 'center', color: '#2c3e50', marginTop: '30px' }}>Sign Up</h1>
      <form
        onSubmit={handleSubmit}
        style={{
          display: 'flex',
          flexDirection: 'column',
          width: '350px',
          margin: '30px auto',
          padding: '25px',
          border: '1px solid #ddd',
          borderRadius: '10px',
          boxShadow: '0 4px 15px rgba(0, 0, 0, 0.1)',
          backgroundColor: '#fdfdfd',
        }}
      >
        <input
          type="text"
          placeholder="Enter name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{
            padding: '12px',
            marginBottom: '5px',
            borderRadius: '5px',
            border: '1px solid #ccc',
            fontSize: '16px',
          }}
        />
        {errors.name && <p style={{ color: 'red', fontSize: '14px', marginBottom: '10px' }}>{errors.name}</p>}

        <input
          type="password"
          placeholder="Enter the password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{
            padding: '12px',
            marginBottom: '5px',
            borderRadius: '5px',
            border: '1px solid #ccc',
            fontSize: '16px',
          }}
        />
        {errors.password && <p style={{ color: 'red', fontSize: '14px', marginBottom: '10px' }}>{errors.password}</p>}

        <input
          type="email"
          placeholder="Enter email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{
            padding: '12px',
            marginBottom: '5px',
            borderRadius: '5px',
            border: '1px solid #ccc',
            fontSize: '16px',
          }}
        />
        {errors.email && <p style={{ color: 'red', fontSize: '14px', marginBottom: '10px' }}>{errors.email}</p>}

        <input
          type="number"
          placeholder="Enter the phone number"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          style={{
            padding: '12px',
            marginBottom: '5px',
            borderRadius: '5px',
            border: '1px solid #ccc',
            fontSize: '16px',
          }}
        />
        {errors.phone && <p style={{ color: 'red', fontSize: '14px', marginBottom: '10px' }}>{errors.phone}</p>}

        {/* ✅ Success Message */}
        {successMsg && (
          <p style={{ color: 'green', textAlign: 'center', marginBottom: '10px', fontWeight: 'bold' }}>
            {successMsg}
          </p>
        )}

        <button
          type="submit"
          style={{
            padding: '12px',
            backgroundColor: '#3498db',
            color: 'white',
            fontSize: '16px',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer',
            transition: 'background-color 0.3s',
          }}
          onMouseOver={(e) => (e.target.style.backgroundColor = '#2980b9')}
          onMouseOut={(e) => (e.target.style.backgroundColor = '#3498db')}
        >
          Sign Up
        </button>
      </form>
    </>
  );
};

export default Signup;
