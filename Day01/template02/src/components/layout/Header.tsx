 
import logoImg from '../../assets/img/logo.png'
export default function Header(){
    return (
        <header className="header">
        <div className="h-inner d-flex space-between">
          <h1 className="logo">
            <a href="#"><img src={logoImg} alt="Section" className="logo-img" /></a>
          </h1>
          <nav className="nav">
            <ul className="nav-items">
              <li className="nav-item"><a href="#first-link">First Link</a></li>
              <li className="nav-item"><a href="#second-link">Second Link</a></li>
              <li className="nav-item"><a href="#third-link">Third Link</a></li>
              <li className="nav-item"><a href="#fourth-link">Fourth Link</a></li>
              <li className="nav-item"><a href="#fifth-link">Fifth Link</a></li>
              <li className="nav-item"><a href="#contact" className="active">Contact</a></li>
            </ul>
          </nav>
          <div className="menu-bar">
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>

      </header>
    );
}