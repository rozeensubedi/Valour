import React from "react"
import {ServiceStyle} from "./service.style"
import {IoIosArrowRoundForward} from "react-icons/io"
import ServiceItem from "./service-item/service-item"
function Service({services}) {
    return (
        <ServiceStyle>
            <div className="site-section site-service-section">
                <div className="wrapper">
                    <header className="section-header">
                        <h2 className="site-title site-title-big">Our Services</h2>
                        <div className="section-subtitle">
                            Focused on results we seek to raise the level of our customers.
                        </div>
                    </header>
                    <div className="site-service-content">
                        {services.map(({title, content}, index) => {
                            return (
                                <ServiceItem
                                    key={`services${title}-${index}`}
                                    title={title}
                                    content={content}
                                    index={index}
                                    icon={
                                        <IoIosArrowRoundForward
                                            size={30}
                                            aria-label={`Navigate to ${title}`}
                                        />
                                    }
                                />
                            )
                        })}
                    </div>
                </div>
            </div>
        </ServiceStyle>
    )
}
export default Service
