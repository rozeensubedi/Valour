import React, { useState } from "react"
import FooterStyle from "./footer.style"
import FooterList from "../../../common/components/footer-list"
import ListItem from "../../../common/components/list-item"
import AccordianItem from "../../../common/components/faq-item"
import FooterLogoImg from "../../../common/assets/images/travel/header/logo.webp"
import { MdKeyboardArrowDown, MdKeyboardArrowUp  } from "react-icons/md";

function Footer({ footerList , socialLinks}) {
  const [panel, setPanel] = useState("panel1")
  return (
    <FooterStyle>
      <div className="acrd-wrapper">
        {footerList &&
          footerList.map(({ title, contentItems }, index) => {
            return (
              <div className="acrd-container">
                <div class="acrd">
                  <AccordianItem
                    expanded={panel}
                    closingIcon={<MdKeyboardArrowDown size={25}/>
                    }
                    openingIcon={<MdKeyboardArrowUp size={25}/>
                    }
                    titleClass={"site-title site-title-medium"}
                    handleChange={() => {
                      setPanel(`panel${index}`)
                    }}
                    panel={`panel${index}`}
                    title={title}
                    content={
                      <>
                        {contentItems &&
                          contentItems.map(({ text, link }, index) => {
                            return (
                              <div
                                key={`${text}-${index}`}
                                className="acrd-list"
                              >
                                <ListItem
                                  listClass={"acrd-list-item"}
                                  link={link}
                                  text={text}
                                />
                              </div>
                            )
                          })}
                      </>
                    }
                  />
                </div>
              </div>
            )
          })}
      </div>

      <div className="site-section site-footer-section">
        <div className="wrapper">
          <div className="column-row mb-50">
            {footerList &&
              footerList.map(({title, contentItems}, index) => {
                return (
                  <div className="column column-2">
                    <div className="detail-rowcolumn">
                      <FooterList
                        className="footer-list"
                        titleClass={"site-title site-title-medium"}
                        title={title}
                        childElement={
                          <>
                            {" "}
                           {contentItems && contentItems.map(({text, link}, index)=>{
                            return  <ListItem
                            listClass={"list-item"}
                            link={link}
                            text={text}
                          />
                           })}
                           
                          </>
                        }
                      />
                    </div>
                  </div>
                )
              })}

            <div className="column column-4 column-md-12 column-sm-12">
              <div className="footer-list-second">
                <h2 className="site-title site-title-medium">
                  Keep Up to Date with the Most Important News
                </h2>
               <div className="social-links-wrapper">
               {socialLinks && socialLinks.map(({link, icon}, index)=>{
                  return <a key={`${link}-${index}`} href={link}>{icon}</a>
                })}
               </div>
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
            <div className="footer-social-menu">facebook</div>
          </div>
        </div>
      </div>
    </FooterStyle>
  )
}

export default Footer
