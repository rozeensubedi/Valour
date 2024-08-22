import React from "react"
import ServiceItemStyle from "./service-item.style"
import {Link} from "gatsby"
function ServiceItem({title, content, icon, index}) {
    return (
        <ServiceItemStyle className="service-section-detail">
            <h3 className="site-title site-title-medium">{title}</h3>
            <p>{content}</p>
            <Link to="#" className="button button-primary button-icon">{icon}</Link>
        </ServiceItemStyle>
    )
}
export default ServiceItem
