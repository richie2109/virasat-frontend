import { motion } from "framer-motion";
import React, { useEffect, useState } from "react";
import { Container, Nav, Navbar } from "react-bootstrap";
import { LazyLoadImage } from "react-lazy-load-image-component";
import "react-lazy-load-image-component/src/effects/blur.css";
import "../../css/why-I-chest.css";
import FooterPage from "./footer";
import { Link } from "react-router-dom";

function WhyIchestExploreMore() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    setShow(true);
  }, []);

  const line1 = "Life is about legacy,".split(" ");
  const line2 = "Virsast.com helps preserve it !!!".split(" ");
  const first = "Life is about legacy, Virasat.com helps preserve it !!!".split(
    " "
  );
  const [key, setKey] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setKey((prevKey) => prevKey + 1);
    }, 3000);

    return () => clearInterval(interval);
  }, []);
  return (
    <>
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
            <img src="./logo.png" alt="alternative" />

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
              <Nav.Link href="/">Home</Nav.Link>
              {/* <Nav.Link href="/services">Services</Nav.Link> */}
              <Nav.Link href="/features">Features</Nav.Link>
              {/* <Nav.Link href="/">Partners</Nav.Link> */}

              <Link className="partner" to="/home#aboutus">
                Partners
              </Link>
              <Nav.Link href="#">Why virasat</Nav.Link>
              <Nav.Link href="/contact-us">Contact Us</Nav.Link>
              {/* <button class="button">
                      <span class="button-content">Contact Us</span>
                    </button> */}
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>
      <div className={`your-component ${show ? "fade-in-element" : ""}`}>
        <div className="whyichest_base">
          <div className="whyichest_main">
            <div className="whyichest_heading">
              <h1>
                Why Virasat.com?
              </h1>

              <LazyLoadImage
                className="whyichest_heading_logo"
                src="/img/why.webp"
                alt="whyichest"
                effect="blur"
              />
            </div>
            <div className="whyichest_paragraph">
              <p>
                Do you have a contingency plan in case of unforeseen
                circumstances? A live transition document ensuring a seamless
                handover. Are your important documents under the oversight of
                trusted executors? Have you discussed your plans for
                inheritance, legacy, and beneficiaries with your close family
                and friends? Do you have a confidant, like a lawyer, who is
                aware of and can oversee your plans? Do you possess a private
                space for your most personal matters that you wish to keep
                confidential until you're ready to share?
              </p>
            </div>
            <br />

            <div className="whyichest_second_para">
              <div className="whyichest_image">
                <LazyLoadImage
                  className="whyichest_image_img"
                  src="/img/Data-Storage-Security.webp"
                  alt="secure_data_image "
                  effect="blur"
                />
              </div>
              <div className="whyichest_content">
                <p>
                  Imagine a digital sanctuary—a secure haven where your
                  invaluable assets and vital information find refuge. Picture
                  an online repository designed not just for storage but for the
                  precise transmission of your legacy to trusted hands. This
                  platform stands as a bastion of security, a fortress
                  safeguarding your wealth, documents, and plans.
                </p>
                <br />
                <p>
                  This repository, a modern marvel, is more than a vault—it's a
                  bridge. A bridge between your lifetime of hard work and the
                  seamless transition to your chosen heirs and stewards. It's
                  meticulously crafted to cater to your needs, offering a
                  conduit through which your legacy flows—protected, organized,
                  and ready to be passed on at your behest. This is where the
                  role of trustees and attorneys becomes pivotal. Within this
                  digital realm, these trusted individuals are granted
                  access—gatekeepers who oversee the passage of your assets,
                  ensuring your wishes are meticulously carried out. They stand
                  at the threshold of this repository, ready to execute your
                  desires with precision and care. This platform isn't just
                  about security; it's about empowerment. It empowers you to
                  control the flow of your legacy, allowing you to designate and
                  manage beneficiaries, dictate your inheritance, and ensure
                  your intentions are crystal clear. It's your vision, your
                  plans, preserved within this digital stronghold until the time
                  is right.
                </p>
              </div>
            </div>
            <br />
            <div className="whyichest_last_para">
              <p>
                In essence, this repository transcends the digital realm; it's a
                guardian of your life's work, a conduit for your aspirations,
                and a testament to your foresight. It stands tall as a testament
                to your prudence, ensuring that your legacy endures, untarnished
                and resolute, for generations to come.
              </p>
            </div>
          </div>
        </div>

        <FooterPage />
      </div>
    </>
  );
}
export default WhyIchestExploreMore;
