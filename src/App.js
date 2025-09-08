import React from "react";
import Header from "./components/header/Header";
import Promo from "./components/promo/Promo";
import Brand from "./components/brand/Brand";
import Arrivals from "./components/arrivals/Arrivals";
import Banner from "./components/banner/Banner";
import Favourite from "./components/favourite/Favourite";
import Vouchers from "./components/vouchers/Vouchers";
import Rectangle from "./components/rectangle/Rectangle";
import Footer from "./components/footer/Footer";
function App() {
  return (
    <>
      <div className="wrapper__one">
        <Header />
        <Promo />
        <Brand />
        <Arrivals />
        <Banner />
        <Favourite />
        <Vouchers />
        <Rectangle />
        <Footer />
      </div>
    </>
  );
}

export default App;
