import React from "react"
import HostingServicesStyle from "./services.style"
import ServiceCard from "./service-card"
import { IoIosArrowRoundForward } from "react-icons/io"
import serviceImgOne from "../../../common/assets/images/hosting/service/service-icon-one.png"
import serviceImgTwo from "../../../common/assets/images/hosting/service/service-icon-two.png"
import serviceImgThree from "../../../common/assets/images/hosting/service/service-icon-three.png"
import serviceImgFour from "../../../common/assets/images/hosting/service/service-icon-four.png"
import serviceImgFive from "../../../common/assets/images/hosting/service/service-img.png"

function Services() {
  return (
    <HostingServicesStyle>
      <div className="site-section site-service-section">
        <div className="wrapper">
          <div className="column-row mb-50">
            <div className="column column-7 column-sm-12">
              <h2 className="site-title site-title-big">
                Checkout All of Best Services that We Provide for You
              </h2>
            </div>
          </div>
          <div className="column-row">
            <ServiceCard
              classes="column column-4 column-sm-12 mb-30"
              title="Wordpress Hosting"
              img={serviceImgOne}
              paragraphContent="WordPress Hosting prov environment tailored to the needs of WordPress websitesoptimized servers"
              footerTitle="Starting at:"
              footerTitleSpan="$20.00/mo"
              buttonLink="#"
            />
            <ServiceCard
              classes="column column-4 column-sm-12 mb-30"
              title="Shared Hosting"
              img={serviceImgTwo}
              paragraphContent="WordPress Hosting prov environment tailored to the needs of WordPress websites optimized"
              footerTitle="Starting at:"
              footerTitleSpan="$20.00/mo"
            />
            <ServiceCard
              classes="column column-4 column-sm-12 mb-30"
              title="Cloud Servers"
              img={serviceImgThree}
              paragraphContent="WordPress Hosting prov environment tailored to the needs of WordPress websites optimized"
              footerTitle="Starting at:"
              footerTitleSpan="$20.00/mo"
            />
          </div>
          <div className="column-row">
            <ServiceCard
              classes="column column-6 column-sm-12 mb-30"
              img={serviceImgFive}
              contentTitle="Free 24/7 Support"
              paragraphContent="WordPress Hosting prov environment tailored to the needs of WordPress websites optimized"
              buttonText="Live Chat"
              buttonLink="#"
            />
            <ServiceCard
              classes="column column-6 column-sm-12 mb-30"
              img={serviceImgFour}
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
