import React from "react"
import FooterList from "../../../common/components/footer-list"
import FooterStyleWrapper from "./footer.style"
import JCB from "../../../common/assets/images/hosting/footer/payment/jcb.png"
import MasterCard from "../../../common/assets/images/hosting/footer/payment/master-card.png"
import Paypal from "../../../common/assets/images/hosting/footer/payment/paypal.png"
import Visa from "../../../common/assets/images/hosting/footer/payment/visa.png"
import { FaFacebookF } from "react-icons/fa"
import { LiaLinkedinIn } from "react-icons/lia"
import { BsTwitterX } from "react-icons/bs"

function Footer() {
  return (
    <FooterStyleWrapper>
      <div className="site-section site-footer-section">
        <div className="wrapper">
          <div className="column-row">
            <div className="column column-4 column-sm-6 column-xs-12 mb-30">
              <h2 className="site-title site-title-medium">hostco</h2>
              <p>
                We are Hostco, a web hosting company with 24/7 customer support.
                We provide best hosting solutions for your hosting needs. Our
                clients from personal to corporate. Our data center are all over
                the world to ensure your website is always up. You can choose
                shared hosting, vps hosting or cloud hosting. You can also be
                hosting reseller here. Happy hosting with us.
              </p>
              <h3 className="site-title site-title-small">We Accepted</h3>
              <div className="column-row column-row-small">
                <div className="column column-3">
                  <img src={JCB} />
                </div>
                <div className="column column-3">
                  <img src={MasterCard} />
                </div>
                <div className="column column-3">
                  <img src={Paypal} />
                </div>
                <div className="column column-3">
                  <img src={Visa} />
                </div>
              </div>
            </div>

            <FooterList
              footerClass="column column-2 column-sm-6 column-xs-12 mb-30"
              titleClass="site-title site-title-medium"
              title={"Hosting"}
              childElement={
                <ul className="footer-list-items">
                  <li>
                    <a href="#">Shared Hosting</a>
                  </li>
                  <li>
                    <a href="#">Dedicated Hosting</a>
                  </li>
                  <li>
                    <a href="#">Reseller Hosting</a>
                  </li>
                  <li>
                    <a href="#">Vps Hosting</a>
                  </li>
                  <li>
                    <a href="#">Wordpress Hosting</a>
                  </li>
                  <li>
                    <a href="#">Cloud Hosting</a>
                  </li>
                </ul>
              }
            />
            <FooterList
              footerClass="column column-2 column-sm-6 column-xs-12 mb-30"
              titleClass="site-title site-title-medium"
              title={"Company"}
              childElement={
                <ul className="footer-list-items">
                  <li>
                    <a href="#">About</a>
                  </li>
                  <li>
                    <a href="#">Blog</a>
                  </li>
                  <li>
                    <a href="#">Faq</a>
                  </li>
                </ul>
              }
            />
            <div className="column column-4 column-sm-6 column-xs-12 mb-30">
              <h2 className="site-title site-title-medium">Newsletter</h2>
              <p>
                Signup for our newsletter to get the latest news in your inbox.
              </p>
              <form action="">
                <div className="form-email-wrapper">
                  <input type="email" placeholder="enter your email" />
                  <a className="button-subscribe" href="">
                    Submit
                  </a>
                </div>
              </form>
              <p>Your email is safe with us. We don't spam.</p>
              <div className="social-link-wrapper">
                <h3 className="site-title site-title-small">Follow Us on</h3>
                <div className="social-links">
                  <a href="#">
                    <FaFacebookF />
                  </a>
                  <a href="#">
                    <LiaLinkedinIn />
                  </a>
                  <a href="#">
                    <BsTwitterX />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </FooterStyleWrapper>
  )
}

export default Footer
