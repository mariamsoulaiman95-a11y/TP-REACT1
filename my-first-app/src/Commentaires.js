import React, { useState } from "react";

function Commentaire() {
  const [texte, setTexte] = useState("");
  const [listeCommentaires, setListeCommentaires] = useState([]);

  const ajouterCommentaire = (e) => {
    e.preventDefault(); 
    if (texte.trim() !== "") {
      setListeCommentaires([...listeCommentaires, texte]);
      setTexte(""); 
    }
  };

  return (
    <div style={{ marginTop: "15px" }}>
      <form onSubmit={ajouterCommentaire}>
        <input
          type="text"
          placeholder="Écrire un commentaire..."
          value={texte}
          onChange={(e) => setTexte(e.target.value)}
        />
        <button type="submit">Ajouter</button>
      </form>

      <ul>
        {listeCommentaires.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

export default Commentaire;