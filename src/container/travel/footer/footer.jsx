import React, { useState } from "react"
import FooterStyle from "./footer.style"
import FooterList from "../../../common/components/footer-list"
import ListItem from "../../../common/components/list-item"
import AccordianItem from "../../../common/components/faq-item"
import FooterLogoImg from "../../../common/assets/images/travel/header/logo.webp"

function Footer() {
  const [panel, setPanel] = useState("panel1")
  return (
    <FooterStyle>
      <div className="acrd-wrapper">
        <div className="acrd-container">
          <div class="acrd">
            <AccordianItem
              expanded={panel}
              openingIcon={"open"}
              closingIcon={"close"}
              titleClass={"site-title site-title-medium"}
              handleChange={() => {
                setPanel(panel === "panel1" ? "" : "panel1")
              }}
              panel={`panel1`}
              title={`Politics`}
              content={
                <div className="acrd-list">
                  <ListItem
                    listClass={"acrd-list-item"}
                    link="https://www.facebook.com"
                    text={"2024 Elections"}
                  />
                  <ListItem
                    listClass={"acrd-list-item"}
                    link="https://www.facebook.com"
                    text={"US Presidential Election"}
                  />
                  <ListItem
                    listClass={"acrd-list-item"}
                    link="https://www.facebook.com"
                    text={"Facts"}
                  />
                </div>
              }
            />
            <AccordianItem
              expanded={panel}
              openingIcon={"open"}
              closingIcon={"close"}
              titleClass={"site-title site-title-medium"}
              handleChange={() => {
                setPanel(panel === "panel2" ? "" : "panel2")
              }}
              panel={`panel2`}
              title={`Economics`}
              content={
                <div className="acrd-list">
                  <ListItem
                    listClass={"acrd-list-item"}
                    link="https://www.facebook.com"
                    text={"Inflation and Deflation"}
                  />
                  <ListItem
                    listClass={"acrd-list-item"}
                    link="https://www.facebook.com"
                    text={"International Trade"}
                  />
                  <ListItem
                    listClass={"acrd-list-item"}
                    link="https://www.facebook.com"
                    text={"Labor Market"}
                  />
                  <ListItem
                    listClass={"acrd-list-item"}
                    link="https://www.facebook.com"
                    text={"Financial Markets"}
                  />
                  <ListItem
                    listClass={"acrd-list-item"}
                    link="https://www.facebook.com"
                    text={"Banking"}
                  />
                </div>
              }
            />
            <AccordianItem
              expanded={panel}
              openingIcon={"open"}
              closingIcon={"close"}
              titleClass={"site-title site-title-medium"}
              handleChange={() => {
                setPanel(panel === "panel3" ? "" : "panel3")
              }}
              panel={`panel3`}
              title={`World`}
              content={
                <div className="acrd-list">
                  <ListItem
                    listClass={"acrd-list-item"}
                    link="https://www.facebook.com"
                    text={"China"}
                  />
                  <ListItem
                    listClass={"acrd-list-item"}
                    link="https://www.facebook.com"
                    text={"India"}
                  />
                  <ListItem
                    listClass={"acrd-list-item"}
                    link="https://www.facebook.com"
                    text={"Africa"}
                  />
                  <ListItem
                    listClass={"acrd-list-item"}
                    link="https://www.facebook.com"
                    text={"United Kingdom"}
                  />
                  <ListItem
                    listClass={"acrd-list-item"}
                    link="https://www.facebook.com"
                    text={"Australia"}
                  />
                  <ListItem
                    listClass={"acrd-list-item"}
                    link="https://www.facebook.com"
                    text={"Europe"}
                  />
                  <ListItem
                    listClass={"acrd-list-item"}
                    link="https://www.facebook.com"
                    text={"Middle East"}
                  />
                </div>
              }
            />
            <AccordianItem
              expanded={panel}
              openingIcon={"open"}
              closingIcon={"close"}
              titleClass={"site-title site-title-medium"}
              handleChange={() => {
                setPanel(panel === "panel4" ? "" : "panel4")
              }}
              panel={`panel4`}
              title={`Business`}
              content={
                <div className="acrd-list">
                  <ListItem
                    listClass={"acrd-list-item"}
                    link="https://www.facebook.com"
                    text={"International Business"}
                  />
                  <ListItem
                    listClass={"acrd-list-item"}
                    link="https://www.facebook.com"
                    text={"Workplace and Human Resources"}
                  />
                  <ListItem
                    listClass={"acrd-list-item"}
                    link="https://www.facebook.com"
                    text={"Sustainability and CSR"}
                  />
                  <ListItem
                    listClass={"acrd-list-item"}
                    link="https://www.facebook.com"
                    text={"Financial Markets"}
                  />
                  <ListItem
                    listClass={"acrd-list-item"}
                    link="https://www.facebook.com"
                    text={"Retail and E-commerce"}
                  />
                  <ListItem
                    listClass={"acrd-list-item"}
                    link="https://www.facebook.com"
                    text={"Technology and Innovation"}
                  />
                  <ListItem
                    listClass={"acrd-list-item"}
                    link="https://www.facebook.com"
                    text={"Startups and Entrepreneurship"}
                  />
                </div>
              }
            />
          </div>
        </div>
      </div>

      <div className="site-section site-footer-section">
        <div className="wrapper">
          <div className="column-row mb-50">
            <div className="column column-2">
              <div className="detail-rowcolumn">
                <FooterList
                  className="footer-list"
                  titleClass={"site-title site-title-medium"}
                  title="Politics"
                  childElement={
                    <>
                      {" "}
                      <ListItem
                        listClass={"list-item"}
                        link="https://www.facebook.com"
                        text={"2024 Elections"}
                      />
                      <ListItem
                        listClass={"list-item"}
                        link="https://www.facebook.com"
                        text={"US Presidential Election"}
                      />
                      <ListItem
                        listClass={"list-item"}
                        link="https://www.facebook.com"
                        text={"Facts"}
                      />
                    </>
                  }
                />
              </div>
            </div>

            <div className="column column-2">
              <div className="detail-rowcolumn">
                <FooterList
                  className="footer-list"
                  titleClass={"site-title site-title-medium"}
                  title="Economics"
                  childElement={
                    <>
                      <ListItem
                        listClass={"list-item"}
                        link="https://www.facebook.com"
                        text={"Global Economic Trends"}
                      />
                      <ListItem
                        listClass={"list-item"}
                        link="https://www.facebook.com"
                        text={"Inflation and Deflation"}
                      />
                      <ListItem
                        listClass={"list-item"}
                        link="https://www.facebook.com"
                        text={"International Trade"}
                      />
                      <ListItem
                        listClass={"list-item"}
                        link="https://www.facebook.com"
                        text={"Labor Market"}
                      />
                      <ListItem
                        listClass={"list-item"}
                        link="https://www.facebook.com"
                        text={"Financial Markets"}
                      />
                      <ListItem
                        listClass={"list-item"}
                        link="https://www.facebook.com"
                        text={"Banking"}
                      />
                    </>
                  }
                />
              </div>
            </div>

            <div className="column column-2">
              <div className="detail-rowcolumn">
                <FooterList
                  className="footer-list"
                  titleClass={"site-title site-title-medium"}
                  title="World"
                  childElement={
                    <>
                      <ListItem
                        listClass={"list-item"}
                        link="https://www.facebook.com"
                        text={"United States"}
                      />
                      <ListItem
                        listClass={"list-item"}
                        link="https://www.facebook.com"
                        text={"China"}
                      />
                      <ListItem
                        listClass={"list-item"}
                        link="https://www.facebook.com"
                        text={"India"}
                      />
                      <ListItem
                        listClass={"list-item"}
                        link="https://www.facebook.com"
                        text={"Africa"}
                      />
                      <ListItem
                        listClass={"list-item"}
                        link="https://www.facebook.com"
                        text={"United Kingdom"}
                      />
                      <ListItem
                        listClass={"list-item"}
                        link="https://www.facebook.com"
                        text={"Australia"}
                      />
                      <ListItem
                        listClass={"list-item"}
                        link="https://www.facebook.com"
                        text={"Europe"}
                      />
                      <ListItem
                        listClass={"list-item"}
                        link="https://www.facebook.com"
                        text={"Middle East"}
                      />
                    </>
                  }
                />
              </div>
            </div>

            <div className="column column-2">
              <div className="detail-rowcolumn">
                <FooterList
                  className="footer-list"
                  titleClass={"site-title site-title-medium"}
                  title="Business"
                  childElement={
                    <>
                      <ListItem
                        listClass={"list-item"}
                        link="https://www.facebook.com"
                        text={"International Business"}
                      />
                      <ListItem
                        listClass={"list-item"}
                        link="https://www.facebook.com"
                        text={"Workplace and Human Resources"}
                      />
                      <ListItem
                        listClass={"list-item"}
                        link="https://www.facebook.com"
                        text={"Sustainability and CSR"}
                      />
                      <ListItem
                        listClass={"list-item"}
                        link="https://www.facebook.com"
                        text={"Financial Markets"}
                      />
                      <ListItem
                        listClass={"list-item"}
                        link="https://www.facebook.com"
                        text={"Retail and E-commerce"}
                      />
                      <ListItem
                        listClass={"list-item"}
                        link="https://www.facebook.com"
                        text={"Technology and Innovation"}
                      />
                      <ListItem
                        listClass={"list-item"}
                        link="https://www.facebook.com"
                        text={"Startups and Entrepreneurship"}
                      />
                    </>
                  }
                />
              </div>
            </div>

            <div className="column column-4 column-md-12 column-sm-12">
              <div className="footer-list-second">
                <h2 className="site-title site-title-medium">
                  Keep Up to Date with the Most Important News
                </h2>
                <p>
                  By pressing the Subscribe button, you confirm that you have
                  read and are agreeing to our{" "}
                  <a href="https://www.facebook.com">Privacy Policy</a> and{" "}
                  <a href="https://www.facebook.com">Terms of Use</a>
                </p>
              </div>
            </div>
          </div>

          <div className="footer-bottom-content">
            <div className="footer-bottom-details">
              <img src={FooterLogoImg} alt="" />
              <div className="footer-bottom-area">
                <p>© 2024 Valour. All Rights Reserved.</p>
                <a href="https://www.facebook.com">Terms of Use</a>

                <a href="https://www.facebook.com">Privacy Policy</a>
                <a href="https://www.facebook.com">Buy Now</a>
              </div>
            </div>
            <div className="footer-social-menu">
              facebook
            </div>
          </div>
        </div>
      </div>
    </FooterStyle>
  )
}

export default Footer
