import React from 'react';
import { IoLogoGooglePlaystore } from "react-icons/io5";
import { FaAppStore } from "react-icons/fa";
import { Link } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';

const Footer = () => {
  return (
    <footer style={{ backgroundColor: '#1f2d3d', color: '#fff' }}>
      {/* Newsletter Section */}
      <div className="text-center py-5" style={{ backgroundColor: '#2a3b4d' }}>
        <h3 className="fw-bold">SUBSCRIBE TO OUR NEWS LETTER</h3>
        <div className="d-flex justify-content-center gap-5 mt-2">
          <li>
            <span style={{ color: '#00bfff', cursor: 'pointer' }}>COLLEGE NOTIFICATIONS</span>
          </li>
          <li>
            <span style={{ color: '#00bfff', cursor: 'pointer' }}>EXAM NOTIFICATIONS</span>
          </li>
          <li>
            <span style={{ color: '#00bfff', cursor: 'pointer' }}>NEWS UPDATES</span>
          </li>
        </div>

        {/* Newsletter Input */}
        <div className="container mt-4">
          <div className="row justify-content-center">
            <div className="col-md-8 d-flex g-2">
              <input
                type="email"
                placeholder="ENTER YOUR EMAIL ID"
                style={{ backgroundColor: '#1a2533', border: 'none', color: 'white', width: '300px' }}
              />
              <input
                type="text"
                placeholder="+91 ENTER YOUR MOBILE NO"
                style={{ backgroundColor: '#1a2533', border: 'none', color: 'white', width: '350px' }}
              />
              <select
                className="form-select text-white"
                style={{ backgroundColor: '#1a2533', border: 'none' }}
              >
                <option style={{ width: '300px', border: 'none' }}>CHOOSE YOUR COURSE</option>
              </select>
              <button
                className="btn"
                style={{ backgroundColor: '#4cb6e9', color: '#fff' }}
              >
                SUBMIT
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Links */}
      <div className="container py-5" style={{ opacity: '0.5' }}>
        <div className="row text-start">
          {/* Top Colleges */}
          <div className="col-md-2">
            <h6 className="fw-bold mb-3">TOP COLLEGES</h6>
            <ul className="list-unstyled">
              <li><Link to="/mba" className="text-white text-decoration-none">M.B.A</Link></li>
              <li><Link to="/btech" className="text-white text-decoration-none">B.TECH/B.E</Link></li>
              <li><Link to="/mca" className="text-white text-decoration-none">MCA</Link></li>
              <li><Link to="/bca" className="text-white text-decoration-none">BCA</Link></li>
              <li><Link to="/mtech" className="text-white text-decoration-none">M.TECH</Link></li>
              <li><Link to="/ma" className="text-white text-decoration-none">MA</Link></li>
              <li><Link to="/ba" className="text-white text-decoration-none">BA</Link></li>
            </ul>
          </div>

          {/* Top Universities */}
          <div className="col-md-2">
            <h6 className="fw-bold mb-3">TOP UNIVERSITIES</h6>
            <ul className="list-unstyled">
              <li><Link to="/engineering" className="text-white text-decoration-none">ENGINEERING</Link></li>
              <li><Link to="/management" className="text-white text-decoration-none">MANAGEMENT</Link></li>
              <li><Link to="/medical" className="text-white text-decoration-none">MEDICAL</Link></li>
              <li><Link to="/law" className="text-white text-decoration-none">LAW</Link></li>
              <li><Link to="/commerce" className="text-white text-decoration-none">COMMERCE</Link></li>
              <li><Link to="/science" className="text-white text-decoration-none">SCIENCE</Link></li>
              <li><Link to="/arts" className="text-white text-decoration-none">ARTS</Link></li>
            </ul>
          </div>

          {/* Top Exams */}
          <div className="col-md-2">
            <h6 className="fw-bold mb-3">TOP EXAM</h6>
            <ul className="list-unstyled">
              <li><Link to="/cat" className="text-white text-decoration-none">CAT</Link></li>
              <li><Link to="/gate" className="text-white text-decoration-none">GATE</Link></li>
              <li><Link to="/jee-main" className="text-white text-decoration-none">JEE-MAIN</Link></li>
              <li><Link to="/neet" className="text-white text-decoration-none">NEET</Link></li>
              <li><Link to="/xat" className="text-white text-decoration-none">XAT</Link></li>
              <li><Link to="/clat" className="text-white text-decoration-none">CLAT</Link></li>
              <li><Link to="/mat" className="text-white text-decoration-none">MAT</Link></li>
            </ul>
          </div>

          {/* Study Abroad */}
          <div className="col-md-3">
            <h6 className="fw-bold mb-3">STUDY ABROAD</h6>
            <ul className="list-unstyled">
              <li>CANADA</li>
              <li>USA</li>
              <li>UK</li>
              <li>UAE</li>
              <li>AUSTRALIA</li>
              <li>GERMANY</li>
              <li>SWEDEN</li>
            
            </ul>
          </div>

          {/* Other Links */}
          <div className="col-md-3">
            <h6 className="fw-bold mb-3">OTHER LINKS</h6>
            <ul className="list-unstyled">
              <li><Link to="/about" className="text-white text-decoration-none">ABOUT COLLEGEDUNIA</Link></li>
              <li><Link to="/contact" className="text-white text-decoration-none">CONTACT US</Link></li>
              <li><Link to="/advertising" className="text-white text-decoration-none">ADVERTISING</Link></li>
              <li><Link to="/career" className="text-white text-decoration-none">CAREER</Link></li>
              <li><Link to="/terms" className="text-white text-decoration-none">TERMS & CONDITIONS</Link></li>
            </ul>
          </div>
        </div>
      </div>

      {/* App Download Section */}
      <div className="container  text-start pb-4">
        <p className="fw-bold">Download the Collegedunia app on</p>
        <span pageYOffset href="https://play.google.com" target="_blank" rel="noopener noreferrer">
          <IoLogoGooglePlaystore style={{display:"inline-block"}}/> Google Play
        </span>
        <span pageYOffset href="https://play.google.com" target="_blank" rel="noopener noreferrer">
          <FaAppStore  style={{display:"inline-block",marginLeft:"100px"}}/> App Store
        </span>
      </div>

      {/* Social Media */}
      <div className="text-center py-3" style={{ backgroundColor: '#16222e' }}>
        <a href="https://facebook.com" className="text-white mx-2"><i className="fab fa-facebook-f"></i></a>
        <a href="https://instagram.com" className="text-white mx-2"><i className="fab fa-instagram"></i></a>
        <a href="https://twitter.com" className="text-white mx-2"><i className="fab fa-twitter"></i></a>
        <a href="https://youtube.com" className="text-white mx-2"><i className="fab fa-youtube"></i></a>
        <a href="https://linkedin.com" className="text-white mx-2"><i className="fab fa-linkedin-in"></i></a>
      </div>
    </footer>
  );
};

export default Footer;