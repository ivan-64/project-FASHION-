import React from "react";
import "./brand.css";
import HM from "./../../img/brands/HM.png";
import obey from "./../../img/brands/Obey.png";
import shopify from "./../../img/brands/Shopify.png";
import lacoste from "./../../img/brands/Lacoste.png";
import levis from "./../../img/brands/Levis.png";
import amazon from "./../../img/brands/Amazon.png";

const Brand = () => {
  return (
    <>
      <section className="brand">
        <div className="container">
          <div className="brands">
            <a href="#!">
              <img src={HM} alt="" />
            </a>
            <a href="#!">
              {" "}
              <img src={obey} alt="" />
            </a>
            <a href="#!">
              {" "}
              <img src={shopify} alt="" />
            </a>
            <a href="#!">
              <img src={lacoste} alt="" />
            </a>
            <a href="#!">
              <img src={levis} alt="" />
            </a>
            <a href="#!">
              <img src={amazon} alt="" />
            </a>
          </div>
        </div>
      </section>
    </>
  );
};

export default Brand;
