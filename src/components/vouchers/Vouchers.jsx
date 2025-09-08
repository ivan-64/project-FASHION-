import React from "react";
import "./vouchers.css";
import vouchers__img from "../../img/images/vouchers-img.png";
import google from "../../img/icons/google-play.png";
import app__store from "../../img/icons/app-store.png";

const Vouchers = () => {
  return (
    <section className="vouchers">
      <div className="container">
        <div className="wrapper__vouchers">
          <div className="content__vouchers">
            <div className="title__voucher">
              DOWNLOAD APP & GET THE VOUCHER!
            </div>
            <div className="desc__voucher">
              Get 30% off for first transaction using Rondovision mobile app for
              now.
            </div>
            <button className="btn">
              <a href="#!">
                <img src={google} alt="google" />
              </a>
              <a href="#!">
                <img src={app__store} alt="aple" />
              </a>
            </button>
          </div>
          <img src={vouchers__img} alt="img" />
        </div>
      </div>
    </section>
  );
};

export default Vouchers;
