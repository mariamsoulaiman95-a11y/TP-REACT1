import React from "react";
import { Link } from "react-router-dom";

function MovieCard({ id, title, image, rating }) {
  return (
    <Link to={`/movie/${id}`} className="card-link">
      <article className="card">
        <div className="card-poster">
          <img src={image} alt={title} />
        </div>
        <div className="card-info">
          <h2 className="card-title">{title}</h2>
          {rating && <span className="card-rating">Note : {rating}</span>}
        </div>
      </article>
    </Link>
  );
}

export default MovieCard;