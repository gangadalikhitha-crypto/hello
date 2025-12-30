import { Component } from "react";


export default class Cards extends Component {
  render() {
    return (
      <section className="offers-section">
        <div className="offers-grid">

         
          <div className="offer-card">
            <img
              src="https://orderserv-kfc-assets.yum.com/15895bb59f7b4bb588ee933f8cd5344a/images/offers/xl/CHKZINGER.jpg?ver=75.87"
              alt="Free Classic Zinger"/>

            <h3>FREE CLASSIC ZINGER</h3>
            <p>Min. Order Value 499</p>

            <a href="/" className="view-details">View Details</a>

            <button className="apply-btn">Apply Offer</button>
          </div>

     
          <div className="offer-card">
            <img
              src="https://orderserv-kfc-assets.yum.com/15895bb59f7b4bb588ee933f8cd5344a/images/offers/xl/ADDCHK99.jpg?ver=75.87"
              alt="2 PC Hot & Crispy Chicken"
            />

            <h3>2 PC HOT & CRISPY CHICKEN @ RS 99</h3>
            <p>Min. Order Value 499</p>

            <a href="/" className="view-details">View Details</a>

            <button className="apply-btn">Apply Offer</button>
          </div>

       
          <div className="offer-card">
            <img
              src="https://orderserv-kfc-assets.yum.com/15895bb59f7b4bb588ee933f8cd5344a/images/offers/xl/BIGSAVE.jpg?ver=75.87"
              alt="Upto Rs 100 Off"
            />

            <h3>UPTO RS 100 OFF</h3>
            <p>Min. Order Value 699</p>

            <a href="/" className="view-details">View Details</a>

            <button className="apply-btn">Apply Offer</button>
          </div>

        </div>
      </section>
    );
  }
}