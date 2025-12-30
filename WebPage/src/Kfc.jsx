import { Component } from "react";
import About from "./component/About";
import Footer from "./component/Footer";
import Menu from "./component/Menu";
import Nav from "./component/Nav";
import { offerData, footerData } from "./data"; // ✅ IMPORTANT

export default class Kfc extends Component {
  render() {
    return (
      <>
        <Nav />
        <Menu />
        <About offers={offerData} />
        <Footer footer={footerData} />
      </>
    );
  }
}
