// import logo from './logo.svg';
// import { use, useState } from 'react';
import './App.css';
import Greeting from './greeting';  // import Greeting component 
import { useState } from 'react';

function App() {
  const [count, setCount] = useState(0);
  function clickHandler(){
    setCount(count + 1); // update count state dynamically
  }
  function alertHandler(){
    alert(Greeting({ name: "DK", age: 25 }));  // for alert test
  }
  return (
    <div>
      <h1>Hello World</h1>
      <h2>Count: {count}</h2>

      {/* use Greeting component here: */}
      <Greeting name="shailesh" age={25} />
      <br />
      {/* use clickHandler function on button click */}
      <button onClick={clickHandler}>Click Me</button> 
      <button onClick={() => setCount(0)}>clear</button>
      <br />
      <button onClick={alertHandler}>alet</button>
    </div>
  );
}
export default App;
