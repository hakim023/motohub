import React from "react";
import { Link } from "react-router-dom";
import { FaFacebookF, FaInstagram, FaYoutube, FaPhoneAlt } from "react-icons/fa";
import { MdEmail, MdLocationOn } from "react-icons/md";
import { Motorbike } from "lucide-react";
import "../assets/scss/components/_footer.scss";

const Footer: React.FC = () => {
  return (
    <footer>
    
      <div className="container">
      
        <div className="column">
          <h2 className="logo">
            <Motorbike size={40} /> Moto World
          </h2>
          <p className="text">
            Moto World — ən keyfiyyətli motosikletlər, aksesuarlar və icarə xidmətləri.
            Peşəkar və etibarlı xidmət ilə hər zaman sizinləyik.
          </p>
        </div>

        {/* QUICK LINKS */}
        <div className="column">
          <h3 className="title">Tez keçidlər</h3>
          <ul className="list">
            <li><Link to="/" className="link">Ana Səhifə</Link></li>
            <li><Link to="/accessories" className="link">Aksesuarlar</Link></li>
            <li><Link to="/satis" className="link">Satış</Link></li>
            <li><Link to="/rent" className="link">İcarə</Link></li>
            <li><Link to="/chat" className="link">Chat</Link></li>
          </ul>
        </div>

        {/* CONTACT */}
        <div className="column">
          <h3 className="title">Əlaqə</h3>
          <p className="contact"><FaPhoneAlt /> +994 55 555 55 55</p>
          <p className="contact"><MdEmail /> support@motohub.az</p>
          <p className="contact"><MdLocationOn /> Bakı, Azərbaycan</p>

          {/* SOCIAL ICONS */}
          <div className="socials">
            <a href="#" className="social"><FaFacebookF /></a>
            <a href="#" className="social"><FaInstagram /></a>
            <a href="#" className="social"><FaYoutube /></a>
          </div>
        </div>
      </div>

      {/* BOTTOM */}
      <div className="bottom">
        © 2025 MotoHub — Bütün hüquqlar qorunur.
      </div>
    </footer>
  );
};

export default Footer;
