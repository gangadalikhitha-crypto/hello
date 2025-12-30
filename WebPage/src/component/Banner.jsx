import { Component } from "react";

export default class Banner extends Component {
  render() {
    return (
      <section className="menu-section">
        <h2 className="menu-heading">BROWSE MENU CATEGORIES</h2>

        <div className="menu-grid">
          {/* EPIC BUCKET OF THE DAY */}
          <div className="menu-card large-card">
            <img
              src="https://images.ctfassets.net/wtodlh47qxpt/wAKmOMcpTm0yfspLrl20B/a49799960b22ba96b733f54971d96825/KFC-category-EPIC-Bucket-1_All-in-one-bucket-delivery_-28th-JAN_1.jpg?fm=webp&fit=fill"
              alt="Epic Bucket of the Day"
            />
            <h3>EPIC BUCKET OF THE DAY</h3>
          </div>

          {/* GOLD EDITION */}
          <div className="menu-card">
            <img
              src="https://images.ctfassets.net/wtodlh47qxpt/4AcPJzGNNxfXiF1rWvlydj/2a8548a717ff678fbfb0d881b7367ba8/KFC-Gold-Burger-White-Category-23MAY_4.jpg?fm=webp&fit=fill"
              alt="Gold Edition"
            />
            <h3>GOLD EDITION</h3>
          </div>

          {/* BOX MEALS */}
          <div className="menu-card">
            <img
              src="https://images.ctfassets.net/wtodlh47qxpt/7zQ4a4xD9BW9Qyl03WlTqR/bbcea04b544b8700ea7fe7834d85feb7/KFC-Box-Meals.jpg?fm=webp&fit=fill"
              alt="Box Meals"
            />
            <h3>BOX MEALS</h3>
          </div>

          {/* VARIETY BUCKETS */}
          <div className="menu-card">
            <img
              src="https://images.ctfassets.net/wtodlh47qxpt/5iYMlSgO8gr09Rjbn185qs/8f330ee5eb94ba4eff4f4552e361218d/KFC-Variety-Bucket.jpg?fm=webp&fit=fill"
              alt="Variety Buckets"
            />
            <h3>VARIETY BUCKETS</h3>
          </div>

          {/* VEG */}
          <div className="menu-card">
            <img
              src="https://images.ctfassets.net/wtodlh47qxpt/169o6qKazOgakFLMKkHUGY/d9d657af816a140bdaf3f5a7d64e3ef7/KFC-Veg.jpg?fm=webp&fit=fill"
              alt="Veg"
            />
            <h3>VEG</h3>
          </div>

          {/* CHICKEN BUCKETS */}
          <div className="menu-card">
            <img
              src="https://images.ctfassets.net/wtodlh47qxpt/2A4wJjZ8ZvCyj7RSxI3iTk/f403b8ceb2f120bf7ef36d5a913ddf6f/KFC-White-Chicken-Bucket.jpg?fm=webp&fit=fill"
              alt="Chicken Buckets"
            />
            <h3>CHICKEN BUCKETS</h3>
          </div>

          {/* BURGERS */}
          <div className="menu-card">
            <img
              src="https://images.ctfassets.net/wtodlh47qxpt/3NdeHBtjjYPHMAoOTpEZ0w/d6c6fadd15bcfa8f6bc969aa02207f0c/KFC-Burger.jpg?fm=webp&fit=fill"
              alt="Burgers"
            />
            <h3>BURGERS</h3>
          </div>

          {/* SNACKS */}
          <div className="menu-card">
            <img
              src="https://images.ctfassets.net/wtodlh47qxpt/5VQAImh8fghx8cYtmjRBxu/050c6b65545546ecca314321a5dddc15/CAT89?fm=webp&fit=fill"
              alt="Snacks"
            />
            <h3>SNACKS</h3>
          </div>

          {/* RICE BOWLZ */}
          <div className="menu-card">
            <img
              src="https://images.ctfassets.net/wtodlh47qxpt/7tEmaFwdTOKmVNf724nD21/cb386eac4c508bce817d3daa22a1d3b6/KFC-rice-bowl.jpg?fm=webp&fit=fill"
              alt="Rice Bowlz"
            />
            <h3>RICE BOWLZ</h3>
          </div>

          {/* BEVERAGE & DESSERTS */}
          <div className="menu-card">
            <img
              src="https://images.ctfassets.net/wtodlh47qxpt/1cS5c1DDcmYuwT0g2edC3f/48712d8b753b8cb6c6abd662398fec70/KFC-Beverages.jpg?fm=webp&fit=fill"
              alt="Beverage & Desserts"
            />
            <h3>BEVERAGE & DESSERTS</h3>
          </div>
        </div>
      </section>
    );
  }
}