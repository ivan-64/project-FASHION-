import React from "react";
import "./banner.css";
import promo__img from "../../img/images/image 12.jpg";

const Banner = () => {
  return (
    <section className="banner">
      <div className="wrapper__banner">
        <div className="banner__content">
          <banner__img>
            <img src={promo__img} alt="" />
          </banner__img>
          <banner__text>
            <div className="banner__title">
              <span className="banner__span">
                <span>PAYDAY</span>
              </span>{" "}
              SALE NOW
            </div>
            <div className="description">
              Spend minimal $100 get 30% off voucher code for your next purchase
            </div>

            <div className="second__description">
              <span className="desc">1 June - 10 June 2021</span>
              <div className="description">*Terms & Conditions apply</div>
            </div>
            <button className="banner__btn">SHOP NOW</button>
          </banner__text>
        </div>
      </div>
    </section>
  );
};

export default Banner;
