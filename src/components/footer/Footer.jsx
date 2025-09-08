import React from "react";
import "./footer.css";
import fb from "../../img/socials/fb.svg";
import in1 from "../../img/socials/in.svg";
import inst from "../../img/socials/inst.svg";
import tw from "../../img/socials/tw.svg";

const Footer = () => {
  return (
    <section className="footer">
      <div className="container">
        <div className="wrapper__social">
          <div className="social">
            <div className="title__footer">FASHION</div>
            <div className="desc__footer">
              Complete your style with awesome clothes from us.
            </div>
            <div className="icon__footer">
              <a href="#!">
                <img src={fb} alt="facebook" />
              </a>

              <a href="#!">
                <img src={inst} alt="instagram" />
              </a>
              <a href="#!">
                <img src={tw} alt="tw" />
              </a>
              <a href="#!">
                <img src={in1} alt="in" />
              </a>
            </div>
          </div>
          <div className="list">
            <a href="#!">
              {" "}
              <ul>
                <li>Company</li>
                <li>About</li>
                <li>Contact us</li>
                <li>Support</li>
                <li>Careers</li>
              </ul>
            </a>

            <a href="#!">
              {" "}
              <ul>
                <li>Quick Link</li>
                <li>Share Location</li>
                <li>Orders Tracking</li>
                <li>Size Guide</li>
                <li>FAQs</li>
              </ul>
            </a>

            <a href="#1">
              {" "}
              <ul>
                <li>Legal</li>
                <li>Terms & conditions</li>
                <li>Privacy Policy</li>
              </ul>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Footer;
