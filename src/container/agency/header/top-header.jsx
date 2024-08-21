import {Link} from "gatsby"
import React from "react"
import {IoMdCall} from "react-icons/io"
import {SiMinutemailer} from "react-icons/si"
import ContactSpan from "./contact-span/contact-span"

const TopHeader = React.memo(({icons, socialLinks}) => {
    let keys = ["facebook", "twitter", "instagram"]
    return (
        <div className="header-area header-top-area">
            <div className="wrapper">
                <div className="top-area-item top-area-left">
                    <ContactSpan
                        className="call-for-help"
                        icon={<IoMdCall size={25} color="#dd131a" aria-hidden="true"/>}
                        content="Call for help: (+09)555 234-8765"
                    />
                    <ContactSpan
                        className="mail-to-us"
                        icon={<SiMinutemailer size={25} color="#dd131a" aria-hidden="true"/>}
                        content="Mail to us: contact@klane.com"
                    />
                </div>
                <div className="top-area-item top-area-right">
                    {socialLinks && socialLinks.map(({icon, link, text}, index) => {
                        return (
                            <a
                                key={`keys${index}`}
                                href={link}
                                className="header-icon-wrapper"
                                tabIndex="0"
                                arial-label={index + "-icon"}
                                rel="noopener noreferrer"
                            >
                                {icon}
                            </a>
                        )
                    })}
                </div>
            </div>
        </div>
    )
})

export default TopHeader
