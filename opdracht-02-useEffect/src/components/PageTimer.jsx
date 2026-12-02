import { useState, useEffect } from 'react';

const Counter = () => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    document.title = `Count: ${count}`;
  }, [count]); // Update title als count verandert

  return (
    <section>
      <p>{count}</p>
      <button onClick={() => setCount(count + 1)}>+1</button>
    </section>
  );
};