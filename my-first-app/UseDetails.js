import React, {useState,useEffect }from "react";
import axios from axios;
import "bootstrap/dist/css/bootstrap.min.css";
function UserDetails({useSeed}){
    const [userData, setUserData]=useState(null);
    useEffect(()=>{ 
        const fetchUserData=async()=>{ 
      try {
const response=await axios.get('https://randomuser.me/api/');
setUserData(response.data.results[0]);
 }catch(error){ 
    console.error(
        "Erreur lors de la recuperation des donnees" ;
        error
        );
        }  };

    fetchUserData();
    },[userSeed]);

    
  
