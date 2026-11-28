import { Link } from "react-router";

const MovieCard = ({ movie }) => {
  return (
    <div className="bg-white rounded-lg shadow-md p-4">
      <img
        src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
        alt={movie.title}
        className="mb-4"
      />
      <h2 className="text-xl font-bold mb-2">{movie.title}</h2>
      <p className="text-gray-600">{movie.overview}</p>
      <Link
        to={`/movies/${movie.id}`}
        className="text-blue-500 mt-2 inline-block"
      >
        View Details
      </Link>
    </div>
  );
};

export default MovieCard;
