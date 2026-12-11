import React, { useState } from "react";
 import { FaThumbsUp, FaThumbsDown } from "react-icons/fa";
  function LikeDislike() { 
    const [like, setLike] = useState(false); 
    const [dislike, setDislike] = useState(false); 
    const [likeCount, setLikeCount] = useState(0); 
    const [dislikeCount, setDislikeCount] = useState(0); 
    const handleLike = () => { 
        if (!like) { setLike(true); 
            setLikeCount(likeCount + 1); 
            if (dislike) { setDislike(false); 
                setDislikeCount(dislikeCount- 1); } 
            } else { setLike(false); 
                setLikeCount(likeCount- 1); } }; 
    const handleDislike =() =>{ 
        if(!dislike) { setDislike(true); 
            setDislikeCount(dislikeCount+ 1);
             if (like) { setLike(false); 
                setLikeCount(likeCount-1); } 
            }else{ setDislike(false); 
                setDislikeCount(dislikeCount-1); } };
return(
    <div style={{display:"flex",alignItems: "center", gap: "10px"}}>
        <button onClick={handleLike} style={{ background: "none", border: "none", cursor: "pointer", fontSize: "20px", color: like?"blue":"gray",}}>
      <FaThumbsUp />{likeCount}
      </button>
      <button onClick={handleDislike}  style={{ background: "none", border: "none", cursor: "pointer", fontSize: "20px", color: dislike?"red":"gray", }} >
<FaThumbsDown/> {dislikeCount}
      </button>
        
    </div>
  
); }
