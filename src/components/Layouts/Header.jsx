import { useState, useEffect } from 'react';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import '../../styles/HeaderStyle.css';
import { Link } from 'react-router-dom';
import Logo from '../../assets/logo/logo.png';
import LogoBlack from '../../assets/logo/logo-black.png';

function Header() {
  const [nav, setNav] = useState(false);
  const [logo, setLogo] = useState(Logo);

  useEffect(() => {
    const changeValueOnScroll = () => {
      const scrollvalue = document.documentElement.scrollTop;
      scrollvalue > 100 ? setNav(true) : setNav(false);
    };

    window.addEventListener("scroll", changeValueOnScroll);

    return () => {
      window.removeEventListener("scroll", changeValueOnScroll);
    };
  }, []);

  useEffect(() => {
    const changeLogoOnScroll = () => {
      const scrollValue = document.documentElement.scrollTop;
      if (scrollValue > 100) {
        setLogo(LogoBlack);
      } else {
        setLogo(Logo);
      }
    };

    window.addEventListener("scroll", changeLogoOnScroll);

    return () => {
      window.removeEventListener("scroll", changeLogoOnScroll);
    };
  }, []);

  return (
    <header className="header">
      <Navbar
        collapseOnSelect
        expand="lg"
        className={`${nav ? "sticky" : ""}`}
        style={{ backgroundColor: nav ? "#fff" : "transparent" }}
      >
        <Container>
          <Navbar.Brand>
            <Link to="/" className="logo">
             <h1>Admin innovation</h1>
            </Link>
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="responsive-navbar-nav "/>
          <Navbar.Collapse id="responsive-navbar-nav">
            <Nav className="ms-auto">
              <Nav.Link
                as={Link}
                to="/"
                style={{ color: nav ? "#000" : "#fff" }}
              >
                Services
              </Nav.Link>
              <Nav.Link
                as={Link}
                to="/Solutions"
                style={{ color: nav ? "#000" : "#fff" }}
              >
                Solutions
              </Nav.Link>
              <Nav.Link
                as={Link}
                to="/Industries"
                style={{ color: nav ? "#000" : "#fff" }}
              >
                Industries
              </Nav.Link>
              <Nav.Link
                as={Link}
                to="/Works"
                style={{ color: nav ? "#000" : "#fff" }}
              >
                Works
              </Nav.Link>
              <Nav.Link
                as={Link}
                to="/About"
                style={{ color: nav ? "#000" : "#fff" }}
              >
                About
              </Nav.Link>
              <Nav.Link
                as={Link}
                to="/Careers"
                style={{ color: nav ? "#000" : "#fff" }}
              >
                Careers
              </Nav.Link>
              <Nav.Link
                as={Link}
                to="/Contact"
                style={{ color: nav ? "#000"  : "#fff" }}
              >
                Contact
              </Nav.Link>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </header>



  );
}

export default Header;
