import React from "react"
import FooterList from "./footer-list"
import { FooterStylingWrapper } from "./footer.style"
import ListItem from "../../../common/components/list-item"
import { MdOutlineEmail } from "react-icons/md"
import { BiPhoneCall } from "react-icons/bi"
import { IoLocationOutline } from "react-icons/io5"
import FooterInfo from "./footer-info"

function Footer({quickLinks, importantLinks, socialLinks}) {
  return (
    <FooterStylingWrapper>
      <footer className="site-footer-section">
        <div className="wrapper">
          <div className="column-row">
            <FooterInfo socialLinks={socialLinks}/>
            <FooterList
              title={"Quick Links"}
              childElement={
                <>
                  <ul className="footer-list">
                    {quickLinks.map(({title, link}, idx)=>{
                     return <ListItem key={`quickLinksFooter${idx}`} text={title} link={link} />
                      
                    })}
                  </ul>
                </>
              }
            />
            <FooterList
              title={"Important Links"}
              childElement={
                <>
                  <ul className="footer-list">
                    {importantLinks.map(({text, link}, idx)=>{
                     return <ListItem key={`importantLinks${idx}`} text={text} link={link} />
                     
                    })}
                  </ul>
                </>
              }
            />
            <FooterList
              title={"Get In Touch"}
              childElement={
                <>
                  <ul className="footer-list">
                    <ListItem
                      text={
                        <div className="icon-text-wrapper">
                          <MdOutlineEmail color="#FF6809" size={20} />
                          <span>valour@theme.com</span>
                        </div>
                      }
                      link={"#"}
                    />
                    <ListItem
                      text={
                        <div className="icon-text-wrapper">
                          <BiPhoneCall color="#FF6809" size={20} />
                          <span>+241 452 4526</span>
                        </div>
                      }
                      link={"#"}
                    />
                    <ListItem
                      text={
                        <div className="icon-text-wrapper">
                          <IoLocationOutline color="#FF6809" size={20} />
                          <span>
                            2750 Quadra Street Victoria <br /> 2750 Quadra
                            Street Victoria Road, New York, USA
                          </span>
                        </div>
                      }
                      link={"#"}
                    />
                  </ul>
                </>
              }
            />
          </div>
        </div>
      </footer>
    </FooterStylingWrapper>
  )
}

export default Footer
