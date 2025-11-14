import React from "react";
import "./footer.css";

const Footer = () => {
  const openLink = (url) => {
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <footer className="footer">
      <div className="footer-icons">
        <i
          className="fa-brands fa-instagram insta"
          onClick={() =>
            openLink("https://www.instagram.com/accounts/login/?hl=en")
          }
        ></i>
        <i
          className="fa-brands fa-whatsapp whatsapp"
          onClick={() => openLink("https://wa.me/918000000000")}
        ></i>
        <i
          className="fa-brands fa-facebook fb"
          onClick={() => openLink("https://www.facebook.com/")}
        ></i>
        <i
          className="fa-brands fa-twitter twitter"
          onClick={() => openLink("https://x.com/")}
        ></i>
      </div>

      <div className="footer-text">
        <p>© {new Date().getFullYear()} <strong>Md Adil</strong> | All Rights Reserved</p>
      </div>
    </footer>
  );
};

export default Footer;
