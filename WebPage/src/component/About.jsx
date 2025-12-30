import { Component } from "react";

export default class About extends Component {
  render() {
    const { offers } = this.props;

    return (
      <>
        <div className="about-con">
          <div className="sq-box-com">
            <div className="sq-box"></div>
            <div className="sq-box"></div>
            <div className="sq-box"></div>
          </div>

          <h1 className="about-head">Save More as you order</h1>

          <div className="about-card">
            {offers.map((offer) => (
              <div className="about-card-1" key={offer.id}>
                <div>
                  <img className="about-img" src={offer.image} alt={offer.title} />
                </div>

                <div className="about-detail">
                  <h4>{offer.title}</h4>
                  <p>Min. Order Value {offer.minOrderValue}</p>
                  <p className="p">{offer.details}</p>
                  <button className="about-button">{offer.buttonText}</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </>
    );
  }
}
