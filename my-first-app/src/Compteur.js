import { useState } from "react";
import LikeLogo from"./assets/icone8.png";
import DislikeLogo from"./assets/icone9.png";
const Compteur =()=>{
    const [count, setCount] =useState(0);
    const incrementer=()=>{
        setCount(count+1);
        };
    const decrementer=()=>{
        setCount(count-1);
         };
return(
<>
<button onClick={incrementer}>
<img width={18} alt="like" src={LikeLogo}/>
<font color="green">{count}</font>
</button>
<button onClick={decrementer}>
<img width={18} alt="dislike" src={DislikeLogo}/>
<font color="red">{count}</font>
</button>

</>


);
    };
    export default Compteur;