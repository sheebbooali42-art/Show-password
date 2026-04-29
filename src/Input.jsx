import { useState } from "react";
function Input(){
    const[toggle, settoggle]=useState(true);
    function tooglehandaler(){
        settoggle(!toggle)
    };
    return(
<div>
    <input id="inp" type={toggle ? "password" : "text"} />
    <button id="btn" onClick={tooglehandaler}>{toggle ? "show" : "hidden"}</button>
</div>
    )
}
export default Input;