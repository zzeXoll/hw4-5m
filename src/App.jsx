import React, { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div style={{ textAlign: 'center', marginTop: '20px', fontFamily: 'Arial' }}>
      <h2>Счетчик: {count}</h2>
      
      <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', marginBottom: '10px' }}>
        <button onClick={() => setCount(count + 1)}> + </button>
        <button onClick={() => setCount(count + 5)}> +5 </button>
      </div>

      <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', marginBottom: '15px' }}>
        <button onClick={() => setCount(count - 1)}> - </button>
        <button onClick={() => setCount(count - 5)}> -5 </button>
      </div>

      <button onClick={() => setCount(0)} style={{ padding: '5px 15px' }}>
        Сбросить.
      </button>
    </div>
  );
}

export default Counter;
