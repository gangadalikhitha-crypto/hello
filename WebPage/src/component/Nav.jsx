import { Component } from "react";

export default class Navbar extends Component{
    render(){
        return(
            <>
            <div className="row" id="header" >
            <div className="col-9">
                <ul>
                    <li><img src="https://online.kfc.co.in/static/media/kfcLogo.492728c6.svg" alt=""/></li>
                    <li>Menu</li>
                    <li>Deals</li>
                </ul>
            </div>
            <div className="col-3">
                <ul>
                    <li><img src="https://images.ctfassets.net/wtodlh47qxpt/6bJdGLRkksNvWP4LI9ZiFF/cb89d6393492fd093e0f99980abfa39e/Account_Icon.svg?h=36&w=36&fm=webp&fit=fill"
                            alt=""/></li>
                    <li>Sign in</li>
                    <li style={{backgroundColor: '#212529',width: '1px',height: '30px'}}></li>
                    <li><img src="https://images.ctfassets.net/wtodlh47qxpt/6qtBVFuno7pdwOQ9RIvYm9/d13e9b7242980972cf49beddde2cc295/bucket_cart_icon.svg"
                            alt="" class="buc"/></li>
                </ul>
            </div>

            </div>
            </>
            
            
        )
    }
}