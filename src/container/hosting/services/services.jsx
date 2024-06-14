import React from "react"
import HostingServicesStyle from "./services.style"
import ServiceCard from "./service-card"
import { IoIosArrowRoundForward } from "react-icons/io";

function Services() {
  return (
    <HostingServicesStyle>
      <div className="site-section site-service-section">
        <div className="wrapper">
          <div className="column-row service-section-heading">
            <div className="column column-7">
              <h2>Checkout All of Best Services that We Provide for You</h2>
            </div>
          </div>
          <div className="column-row site-cards">
            <ServiceCard
              classes="column column-4 mb-30"
              title="Wordpress Hosting"
              img="img"
              paragraphContent="WordPress Hosting prov environment tailored to the needs of WordPress websitesoptimized servers"
              footerTitle="Starting at:"
              footerTitleSpan="$20.00/mo"
              buttonLink="#"
            />
            <ServiceCard
              classes="column column-4 mb-30"
              title="Shared Hosting"
              img="img"
              paragraphContent="WordPress Hosting prov environment tailored to the needs of WordPress websites optimized"
              footerTitle="Starting at:"
              footerTitleSpan="$20.00/mo"
            />
            <ServiceCard
              classes="column column-4 mb-30"
              title="Cloud Servers"
              img="img"
              paragraphContent="WordPress Hosting prov environment tailored to the needs of WordPress websites optimized"
              footerTitle="Starting at:"
              footerTitleSpan="$20.00/mo"
            />
          </div>
          <div className="column-row">
            <ServiceCard
              classes="column column-6 mb-30"
              img="img"
              contentTitle="Free 24/7 Support"
              paragraphContent="WordPress Hosting prov environment tailored to the needs of WordPress websites optimized"
              buttonText="Live Chat"
              buttonLink="#"
            />
            <ServiceCard
              classes="column column-6 mb-30"
              img="img"
              title="Virtual Private Service"
              paragraphContent="WordPress Hosting prov environment tailored to the needs of WordPress websites optimized"
              footerTitle="Starting at:"
              footerTitleSpan="$20.00/mo"
            />
          </div>
        </div>
      </div>
    </HostingServicesStyle>
  )
}

export default Services
