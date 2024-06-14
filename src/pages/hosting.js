import React from 'react'
import HostingStyle from '../container/hosting/hosting.style'
import Banner from "../container/hosting/banner/banner"
import Cta from '../container/hosting/cta/cta'
function Hosting() {
  return (
    <div id="hosting-theme">
      <HostingStyle/>
      <Banner/>
      <Cta/>
      
    </div>
  )
}

export default Hosting