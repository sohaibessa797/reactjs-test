import "./index.scss";

type TProps = {
  companyName: string;
  aboutName: string;
  status: boolean;
  setStatus: React.Dispatch<React.SetStateAction<boolean>>;
};
// interface IProps {
//   companyName: string;
//   aboutName: string;
// }

const Navbar = ({ companyName, aboutName, status, setStatus }: TProps) => {
  function HandleStatus() {
    setStatus(!status);
  }
  return (
    <nav className="navbar">
      <ul className="navbar__list">
        <li>
          <a href="/" className="navbar__link">
            {companyName}
          </a>
        </li>
        <li>
          <a href="/" className="navbar__link">
            Home
          </a>
        </li>
        <li>
          <a href="/" className="navbar__link">
            {aboutName}
          </a>
        </li>
        <li>
          <a href="/" className="navbar__link">
            Contact Us
          </a>
        </li>
        <li>
          <button
            onClick={HandleStatus}
            className="navbar__link navbar__link--button"
          >
            {status ? "Logout" : "Login"}
          </button>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;
