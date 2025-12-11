import "../assets/Styles/Navbar.css";
import { Link } from "react-router-dom";
function Navcomp() {
  const user = "surya "
  return (
    <>
      <nav className="navbar navbar-expand-lg ">
        <div className="container">
          <Link to={"/"}className="navbar-brand">
            Navbar
          </Link>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav mx-auto mb-2 mb-lg-0 gap-lg-5">
              <li className="nav-item">
                <Link to={"/"} className="nav-link active">
                  Home
                </Link>
              </li>
              <li className="nav-item">
                <Link to={`/Clothes/${user}`} className="nav-link">
                  clothes
                </Link>
              </li>
              <li className="nav-item">
                <Link to={"/Electronics"} className="nav-link ">
                  Electronics
                </Link>
              </li>
              <li className="nav-item">
                <Link to={"/Furniture"} className="nav-link ">
                  Furniture
                </Link>
              </li>
              <li className="nav-item">
                <Link to={"/Shoes"} className="nav-link ">
                  Shoes
                </Link>
              </li>
              <li className="nav-item">
                <Link to={"/Miscellaneous"} className="nav-link ">
                  Miscellaneous
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </>
  );
}

export default Navcomp;
