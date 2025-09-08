import React from "react";
import './rectangle.css'

const Rectangle = () => {
    return (
      <section className="rectangle">
        <div className="wrapper__rectangle">
          <div className="title__rectangle">
            <h2> JOIN SHOPPING COMMUNITY TO GET MONTHLY PROMO</h2>
          </div>
          <div className="description__rectangle">
            Type your email down below and be young wild generation
          </div>
          <div className="input__button">
            <input type="text" placeholder="Add your email here" className="input__field" />
            <button className="input__btn">SEND</button>
          </div>
        </div>
      </section>
    );
}
 
export default Rectangle;