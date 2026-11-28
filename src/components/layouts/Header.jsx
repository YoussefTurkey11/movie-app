import { Link } from "react-router";
import ThemeToggle from "../shared/ThemeToggle";

const Header = () => {
  return (
    <header className="bg-gray-800 dark:bg-gray-50 text-white dark:text-black p-4 flex items-center justify-between">
      <Link to="/" className="text-2xl font-bold">
        Movie App
      </Link>

      <nav className="space-x-4">
        <Link to="/" className="hover:underline">
          Home
        </Link>
        <Link to="/movies" className="hover:underline">
          Movies
        </Link>
      </nav>

      <ThemeToggle />
    </header>
  );
};

export default Header;
