import "@fortawesome/fontawesome-svg-core/styles.css";

import { Typography } from "@mui/material";
import AOS from "aos";
import "aos/dist/aos.css";
import React, { useEffect, useRef, useState } from "react";
import "../../src/components/styles.css";

import {
  faArrowTrendUp,
  faFileInvoiceDollar,
  faMoneyBillTrendUp,
  faUserTie,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Container, Nav, Navbar } from "react-bootstrap";
import "./../components/user/whyichest.css";
import Login from "./Login";
import Signup from "./Signup";
import WelcomeIchest from "./my-estate/welcomeIchest";

import { motion } from "framer-motion";
import FooterPage from "./ExploreMore/footer";
// import { Homepagenotification } from "../components/alerting-visitors/notification";
import { Link } from "react-router-dom";

const Home = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
    });
  }, []);
  const [showLogin, setShowLogin] = React.useState(false);
  const [showSignin, setShowSignin] = React.useState(false);

  const partnersRef = useRef(null);
  useEffect(() => {
    const hash = window.location.hash;
    if (hash === "#aboutus") {
      partnersRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  const toggleLogin = () => {
    setShowLogin(!showLogin);
  };

  const handleBack = () => {
    setShowLogin(false);
    setShowSignin(false);
  };
  const toggleSignin = () => {
    togglePopup();
    setShowSignin(!showSignin);
  };
  // popup component
  const [showPopup, setShowPopup] = useState(false);

  const openPopup = () => {
    setShowPopup(true);
  };

  const closePopup = () => {
    setShowPopup(false);
  };
  const [isPopupOpen, setPopupOpen] = useState(false);
  const togglePopup = () => {
    setPopupOpen(!isPopupOpen);
  };

  const line1 = "Life is about legacy,".split(" ");
  const line2 = "Virasathelps preserve it.".split(" ");
  const first = "Life is about legacy, Virasat.com helps preserve it.".split(
    " "
  );
  const [key, setKey] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setKey((prevKey) => prevKey + 1);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const [modalData, setModalData] = useState(null);

  const closeModal = () => {
    setModalData(null);
  };
  return (
    <>
      <div className="homepage_design_main">
        {showPopup && <WelcomeIchest closePopup={closePopup} />}
        {!showPopup && (
          <div className="homepage_design_main">
            <Navbar
              expand="lg"
              fixed="top"
              bg="dark"
              variant="dark"
              aria-label="Main navigation"
              className="navbar_base"
            >
              <Container>
                <Navbar.Brand href="#" className="navbar-brand logo-image">
                  <img src="/img/homepage_logo.png" alt="alternative" />

                  <div className="App_this">
                    <div className="tab_largescreen_view">
                      {first.map((el, i) => (
                        <motion.span
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{
                            duration: 1,
                            delay: i / 10,
                          }}
                          key={i + key * first.length}
                        >
                          {el}{" "}
                        </motion.span>
                      ))}
                    </div>
                    <div className="tab_movile_view">
                      {line1.map((el, i) => (
                        <motion.span
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{
                            duration: 1,
                            delay: i / 10,
                          }}
                          key={i + key * line1.length}
                        >
                          {el}{" "}
                        </motion.span>
                      ))}
                    </div>
                    <div className="tab_movile_view">
                      {line2.map((el, i) => (
                        <motion.span
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{
                            duration: 0.25,
                            delay: i / 10,
                          }}
                          key={i + key * line2.length}
                        >
                          {el}{" "}
                        </motion.span>
                      ))}
                    </div>
                  </div>
                </Navbar.Brand>
                <Navbar.Toggle aria-controls="navbar-nav" />
                <Navbar.Collapse id="navbar-nav">
                  <Nav className="ms-auto">
                    <Nav.Link href="#header">Home</Nav.Link>
                    <Nav.Link href="#features">Features</Nav.Link>
                    <Nav.Link href="#aboutus">Partners</Nav.Link>
                    <Nav.Link href="#whyichest">Why Virasat</Nav.Link>
                    <Nav.Link href="/contact-us">Contact Us</Nav.Link>
                  </Nav>
                </Navbar.Collapse>
              </Container>
            </Navbar>

            {showLogin && (
              <div
                className="login-popup"
                data-aos="fade-up"
                data-aos-offset="200"
                data-aos-delay="50"
                data-aos-duration="1000"
              >
                <div className="login-content">
                  {showLogin && <Login onBack={handleBack} />}
                </div>
              </div>
            )}

            {/* user registeration form  */}
            {showSignin && (
              <div
                className="login-popup"
                data-aos="fade-up"
                data-aos-offset="200"
                data-aos-delay="50"
                data-aos-duration="1000"
              >
                <div className="login-content">
                  {showSignin && <Signup onBack={handleBack} />}
                </div>
              </div>
            )}
            <div
              style={{ marginTop: "60px", position: "fixed", zIndex: "999" }}
            >
              {/* <Homepagenotification /> */}
            </div>
            <div id="header" class="header">
              <div class="container">
                <div class="homepage_main">
                  <div class="homepage_details">
                    <div class="text-container home_page_content">
                      <h2>
                        'Life is about legacy, <br />Virasat.com helps you preserve it.'
                      </h2>
                      <p>
                        “Welcome to Virasat, a reliable platform for managing
                        assets, liabilities, and future planning, backed by
                        expert founders and copyright protection.”{" "}
                      </p>
                    </div>
                    <div className="contact_us">
                      <a href="/Why-Virasat" class="btn-shine">
                        Why Virasat
                      </a>
                    </div>
                  </div>
                  <div class="homepage_image">
                    <div class="image-container">
                      <img
                        class="img-fluid"
                        src="/img/homepage_logo.png"
                        alt="alternative"
                      />
                      <div className="login_buttons">
                        <button
                          class="button btn-solid-lg"
                          onClick={toggleSignin}
                        >
                          <span class="button-content">Sign Up</span>
                        </button>

                        <button
                          class="button btn-solid-lg"
                          onClick={toggleLogin}
                        >
                          <span class="button-content">Sign In</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <FooterPage />
          </div>
        )}
      </div>
    </>
  );
};

export default Home;
