import React, { useState } from "react";
import { FaThumbsUp,FaThumbsDown } from "react-icons/fa";
function LikeDislike(){
    const [like,setLike] =useState(false);
    const [dislike,setDisLike]=useState(false);
    const[likeCount,setLikeCount]=useState(0);
   const[dislikeCount,setDisLikeCount]=useState(0);
   const handleLike=()=> {
   
        setLike(true);
         setDisLike(false);
        setLikeCount(likeCount+1);
       
                 };
const handleDisLike=()  => {
    
        setDisLike(true);
        setLike(false);
        setDisLikeCount(dislikeCount-1);
       
            };
return(
<div style={{ display:"flex",alignItems:"center",gap:"10px"}}>
<button onClick={handleLike} style={{background:"none",border:"none",cursor:"pointer",fontSize:"20px",color:like? "blue":"gray",}}>
    <FaThumbsUp />{likeCount}
</button>
<button onClick={handleDisLike} style={{background:"none",border:"none",cursor:"pointer",fontSize:"20px",color:dislike? "red":"gray",}}>
    <FaThumbsDown />{dislikeCount}
</button>
<span style={{ fontSize: "18px", fontWeight: "bold" }}>
        Total : {likeCount + dislikeCount}
      </span>
</div>

);

  };
  export default LikeDislike;


