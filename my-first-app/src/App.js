import "./App.css";


 function MyButton() {
   return <button>Valider</button>; } 
   const user = { 
    name: "Mariam",
     age: "30", 
     imageUrl: "https://shmector.com/_ph/4/209265408.png", 
     imageSize: 90, 
    };
      export default function App() { 
      return ( 
      <div> 
        <h1>Bonjour {user.name}</h1> 
      <img className="avatar" src={user.imageUrl} 
      alt={"Photo de" + user.name} 
      style={{ width: user.imageSize, height: user.imageSize }} 
      /> <br/> 
      <MyButton />
   
      <br/>
      <LikeDislike/>
           <br/>
     <Commentaire/>
       </div> ); 
       } 