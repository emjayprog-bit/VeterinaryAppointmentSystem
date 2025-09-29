import "./Header.css";
import logo from "../assets/Light.png"; // replace with real logo later
import userIcon from "../assets/user.png"; // profile icon

export default function Header() {
  return (
    <header className="header">
      <div className="header-left">
        <div className="logo-wrapper">
          <img src={logo} alt="Logo" className="logo-header" />
        </div>
        <h1 className="brand-name">FUR-EVER CARE</h1>
      </div>

      <div className="header-right">
        <nav className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#contact">Contact</a>
            <button className="book-btn">Book Now</button>
         <img src={userIcon} alt="User" className="user-icon" />       
        </nav>
      </div>
    </header>
  );
}
