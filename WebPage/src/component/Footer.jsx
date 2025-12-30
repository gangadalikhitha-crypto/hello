import { Component } from "react";

export default class Footer extends Component {
  render() {
    const { footer } = this.props;

    return (
      <div className="container-fluid">
        <div className="row">
          <div className="mainfoot">
            {/* Logo */}
            <div className="footdiv">
              <ul>
                <li>
                  <img
                    src="https://online.kfc.co.in/static/media/kfcLogo.492728c6.svg"
                    alt="KFC"
                  />
                </li>
              </ul>
            </div>

            {/* Footer Columns */}
            {footer.columns.map((col, index) => (
              <div className="footdiv" key={index}>
                <ul>
                  <li>{col.heading}</li>
                  {col.links.map((link, i) => (
                    <li key={i}>
                      <span>{link}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            {/* App Store */}
            <div className="footdiv">
              <ul>
                <li>
                  <img
                    src="https://images.ctfassets.net/wtodlh47qxpt/6BdZsyjLn64c06uCIE73d1/fb530f5d5231533b049463f6c7e8a2b1/google_play.svg"
                    alt=""
                    style={{ width: "130px", marginBottom: "10px" }}
                  />
                </li>
                <li>
                  <img
                    src="https://images.ctfassets.net/wtodlh47qxpt/em3mcMuAdXWlgucSJiTbS/d3ae7e51ed101d829e459355e255c47f/apple.svg"
                    alt=""
                    style={{ width: "130px" }}
                  />
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="row">
          <div className="footbot">
            <p>{footer.copyright}</p>

            <ul>
              <li><img src="https://images.ctfassets.net/wtodlh47qxpt/4ZHyPA2EeaoP3aqtNDriBA/463462a9c27b0aa585e12b21ce3766e0/Social_Insta_White.svg" alt="" /></li>
              <li><img src="https://images.ctfassets.net/wtodlh47qxpt/dKiu2meLcfz2DNwsg7nZw/7194830b1ba6f25b158a23d6b2c4752c/Social_Facebook_White.svg" alt="" /></li>
              <li><img src="https://images.ctfassets.net/wtodlh47qxpt/78z9x0WwdkdXwGVK726EKX/6599ca34ec88e2a6f46d7d94ed85a8ad/Social_Twitter_White.svg" alt="" /></li>
            </ul>
          </div>
        </div>
      </div>
    );
  }
}
