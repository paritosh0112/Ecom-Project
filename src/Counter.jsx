import React, { useState } from 'react';
import './Counter.css'; // link to the CSS file

const Counter = () => {
  const [count, setCount] = useState(10);

  const increment = () => setCount(count + 1);

  const decrement = () => {
    if (count === 0) {
      alert('bhai nhi ho payega ab Decrement');
     return setCount(0);
    }
    setCount(count - 1);
  };

  const add = () => setCount(count + 5);

  const sub = () => {
    
    if (count === 0) {
      alert('bhai nhi ho payega ab subraction');
      setCount(0);
    }
    setCount(count - 2);
  };

  return (
    <div className="counter-container">
      <h1>Counter: {count}</h1>
      <button onClick={increment} className="btn">Increment</button>
      <button onClick={decrement}  className="btn">Decrement</button>
      <button onClick={add} className="btn">Add</button>
      <button onClick={sub}  className="btn">Subtract</button>
    </div>
  );
};

export default Counter;
