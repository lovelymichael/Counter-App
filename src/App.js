import './App.css';
import refreshIcon from '../src/images/refresh-icon.png';
import { useState } from 'react';

function App() {
  const[count, setCount]=useState(0);


  return (
    <div className="App">
     
     <div className="counter-container">
      <div className="refresh-icon">
         <div onClick={()=>setCount(0)}> <img src={refreshIcon} alt='REfresh Icon'/></div>
      </div>
      <h1>TUK Counter App</h1>
      <div className='total-container'>
        <h1>{count}</h1>
      </div>
      <div className="btn-container">
      <button onClick={()=>setCount(count-1)} className='btn-count'>-</button>
      <button onClick={()=>setCount(count+1)} className='btn-count'>+</button>
      </div>  
     </div>
    </div>
  );
}

export default App;
