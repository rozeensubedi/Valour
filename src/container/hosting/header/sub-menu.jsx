import React from "react"
import SubMenuItem from "./sub-menu-item"
import CloudHosting from "../../../common/assets/images/hosting/header/sub-menu/hosting/cloud-hosting.svg"
import DedicatedHosting from "../../../common/assets/images/hosting/header/sub-menu/hosting/dedicated-hosting.svg"
import ResellerHosting from "../../../common/assets/images/hosting/header/sub-menu/hosting/reseller-hosting.svg"
import SharedHosting from "../../../common/assets/images/hosting/header/sub-menu/hosting/shared-hosting.svg"
import VpnHosting from "../../../common/assets/images/hosting/header/sub-menu/hosting/vpn-hosting.svg"
import WordpressHosting from "../../../common/assets/images/hosting/header/sub-menu/hosting/wordpress-hosting.svg"

function SubMenu() {
  return (
    <div className="sub-menu">
      <div className="sub-menu-wrapper">
        <div className="column-row">
          <div className="column column-6">
            <SubMenuItem
              subMenuClass="sub-menu-item"
              subMenuTitleWrapperClass="sub-menu-title-wrapper"
              img={CloudHosting}
              title="Shared Hosting"
              description="Manage Shared Hosting"
            />
          </div>
          <div className="column column-6">
            <SubMenuItem
              subMenuClass="sub-menu-item"
              subMenuTitleWrapperClass="sub-menu-title-wrapper"
              img={DedicatedHosting}
              title="Dedicated Hosting"
              description="Hosting that gives you tools"
            />{" "}
          </div>
        </div>
        <div className="column-row">
          <div className="column column-6">
            <SubMenuItem
              subMenuClass="sub-menu-item"
              subMenuTitleWrapperClass="sub-menu-title-wrapper"
              img={ResellerHosting}
              title="Reseller Hosting"
              description="Earn additional revenue"
            />{" "}
          </div>
          <div className="column column-6">
            <SubMenuItem
              subMenuClass="sub-menu-item"
              subMenuTitleWrapperClass="sub-menu-title-wrapper"
              title="Vps Hosting"
              img={SharedHosting}
            />{" "}
          </div>
        </div>
        <div className="column-row">
          <div className="column column-6">
            <SubMenuItem
              subMenuClass="sub-menu-item"
              subMenuTitleWrapperClass="sub-menu-title-wrapper"
              img={WordpressHosting}
              title="Wordpress Hosting"
              description="WordPress Hosting speed"
            />{" "}
          </div>
          <div className="column column-6">
            <SubMenuItem
              subMenuClass="sub-menu-item"
              subMenuTitleWrapperClass="sub-menu-title-wrapper"
              title="Cloud Hosting"
              img={CloudHosting}
              description="Manage Cloud Hosting"
            />{" "}
          </div>
        </div>
      </div>
    </div>
  )
}

export default SubMenu
