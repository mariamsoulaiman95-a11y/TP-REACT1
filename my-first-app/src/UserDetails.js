import React, { useState, useEffect } from "react"; 
import axios from "axios";
 import "bootstrap/dist/css/bootstrap.min.css";
  function UserDetails({ userSeed }) 
  { const [userData, setUserData] = useState(null); 
    useEffect(() => { 
        const fetchUserData = async () => { 
            try { const response = await axios.get( `https://randomuser.me/api/?seed=${userSeed}` );
             setUserData(response.data.results[0]); } 
             catch (error) { console.error( "Erreur lors de la récupération des données utilisateur :", error ); } }; 
             fetchUserData(); }, [userSeed]);
    if (!userData) { 
        return <p>Chargement des données...</p>; } 
        return ( 
        <div className="card" style={{ width: "18rem" }}>
             <img src={userData.picture.large} 
             alt="User" className="card-img-top" onError={(e) => (e.target.src = "https://via.placeholder.com/150")}/>
            <div className="card-body"> 
              <h5 className="card-title"> 
                {userData.name.first}
                 {userData.name.last} </h5> 
                 <p className="card-text">{userData.email}</p> 
                 </div> 
                 </div>
                  ); 
                }
                  export default UserDetails; 