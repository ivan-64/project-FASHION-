import React from "react";
import './favourite.css'

import Card from '../card/Card'
import promo1 from '../../img/images/promo-01.jpg'
import promo2 from "../../img/images/promo-02.jpg";

const Favourite = () => {
  return (
    <section className="favourite">
      <div className="container">
        <div className="favourite__header">
          <h2 className="title-2">Young’s Favourite</h2>
        </div>
        <div className="card__favourite">
          <Card title="Trending on instagram" img={promo1} />
          <Card title="All Under $40" img={promo2} />
        </div>
      </div>
    </section>
  );
};

export default Favourite;
