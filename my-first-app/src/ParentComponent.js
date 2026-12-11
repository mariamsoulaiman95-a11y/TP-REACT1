import React, {useState} from"react"; 
import UserDetails from"./UserDetails"; 
const ParentComponent=() =>{ 
    const[userSeed, setUserSeed] =useState("initial"); 
    return( <div className="container mt-5"> 
    <h1>User Details</h1>
     <UserDetails userSeed={userSeed} />
      <button className="btn btn-primary mt-3" 
      onClick={() =>setUserSeed(Math.floor(Math.random() *100))} >
         Next RandomUser </button> </div> ); }; 
         export default ParentComponent;