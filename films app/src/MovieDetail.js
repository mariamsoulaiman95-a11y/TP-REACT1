import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import axios from "axios";

function MovieDetail() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    axios
      .get(`https://api.tvmaze.com/shows/${id}`)
      .then((response) => {
        setMovie(response.data);
      })
      .catch((error) => {
        console.error("Erreur :", error);
      });
  }, [id]);

  if (!movie) {
    return <p>Chargement...</p>;
  }

  return (
    <div className="detail-page">
      <Link to="/" className="back-btn">
        Retour
      </Link>

      <h1>{movie.name}</h1>

      <img
        src={movie.image?.medium}
        alt={movie.name}
        className="detail-poster"
      />

      <p>Note : {movie.rating?.average}</p>

      <div className="video-box">
        <p>Aperçu vidéo — {movie.name}</p>
        <p>Lecture indisponible via l'API publique TVMaze (métadonnées uniquement).</p>
      </div>
    </div>
  );
}

export default MovieDetail;