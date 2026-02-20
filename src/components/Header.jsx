import { Link } from "react-router-dom";

function Header() {
  return (
    <header>
      <nav>
        <Link to="/">главная страница</Link> |{" "}
        <Link to="/list">список </Link>
      </nav>
      <hr />
    </header>
  );
}

export default Header;