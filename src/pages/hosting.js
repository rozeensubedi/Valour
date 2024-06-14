import React from 'react'
import HostingStyle from '../container/hosting/hosting.style'
import Banner from "../container/hosting/banner/banner"
import Services from '../container/hosting/services/services'
import RegisterNewDomain from '../container/hosting/register-new-domain/register-new-domain'
function Hosting() {
  return (
    <div id="hosting-theme">
      <HostingStyle/>
      <Banner/>
      <Services/>
      <RegisterNewDomain/>
    </div>
  )
}

export default Hosting