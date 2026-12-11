import React, {useState,useEffect } from "react";
function UserApi() {
    const  [users,setUsers] =useState( []);
    useEffect(()=>{
        async function fetchUsers(){
    try {
const response=await fetch("https://jsonplaceholder.typicode.com/users");
const data = await response.json();
setUsers(data);
}catch(error){console.error("Error fetching user data:"+ error);}
}
fetchUsers();

},[]);
return(
    <div><h1>Liste des utilisateurs</h1>
    <ol>{users.map((user)=>(<li key={user.id}>{user.name}:{user.email}</li>))}
    </ol>

    </div>
);


    }
    export default UserApi;