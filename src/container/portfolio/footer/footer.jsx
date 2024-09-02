import React from "react";
import FooterStyle from "./footer.style";

function Footer() {
  return (
    <FooterStyle>
        <div className="site-section">
            <div className="wrapper">
                <div className="footer-header">
                    <h3 className="site-logo site-title-big mb-20">Logo</h3>
                    <div className="footer-menu mb-20">
                    <a href="/">Services.</a>
                    <a href="/">SKill.</a>
                    <a href="/">Experience.</a>
                    <a href="/">Portfolio.</a>
                    <a href="/">Blog.</a>
                    </div>
                        <div className="footer-bottom">
                        <p>
                            © 2024 All Rights Reserved by <a href="/">Valour</a>
                        </p>
                        </div>
                </div>
            </div>
        </div>
    </FooterStyle>
  );
}

export default Footer;