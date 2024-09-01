import React from "react"
import {IoMdCall} from "react-icons/io"
import {SiMinutemailer} from "react-icons/si"
import ContactSpan from "./contact-span/contact-span"
import { socialIcons } from "../../../common/data/agency-data/social-icons"


const TopHeader = React.memo(({socialLinks}) => {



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
                    {socialLinks && socialLinks.map(({ link, text}, index) => {
                        console.log(text);
                        return (
                            <a
                                key={`keys${index}`}
                                href={link}
                                className="header-icon-wrapper"
                                tabIndex="0"
                                arial-label={index + "-icon"}
                                rel="noopener noreferrer"
                            >
                                {socialIcons[text.toLowerCase()]}
                            </a>
                        )
                    })}
                </div>
            </div>
        </div>
    )
})

export default TopHeader
