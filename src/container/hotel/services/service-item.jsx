import React from 'react'
import PoolSpaImage from "../../../common/assets/images/hotel/pool-spa.png"

function ServiceItem() {
  return (
    <div className="service-item column-2 column-md-4 column-sm-6">
    <div className="service-item-wrapper">
    <img className="mb-10" src={PoolSpaImage} alt="service item"/>
    <p className="service-item-text">Pool & Spa</p>
    </div>
  </div>
  )
}

export default ServiceItem