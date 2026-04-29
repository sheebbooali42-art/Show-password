import { useState } from "react";

function Counter() {
  const [ count, setcount  ] = useState (0);
  function plus(){
      if(count<10){
      setcount(count+1)
      }plus.disabled=count===10
      mns.disabled=false
    };
   function mns (){
    if(count>0){
    setcount( count - 1)
    }
    mns.disabled=count===0;
    plus.disabled=false
  };
  return (
    <div className="card">
      <div>
        <button onClick={plus}>+</button>
        <h3>{count}</h3>
        <button onClick={mns}>-</button>
      </div>
    </div>
  );
}

export default Counter;
