import React from "react"
import SaleCountdownStyle from "./sale-countdown.style"
import SaleCountdownSectionOne from "./sale-countdown-section-one"
import SaleCountdownSectionTwo from "./sale-countdown-section-two"
import ShapeRight from "../shape-right/shape-right"
import { graphql, useStaticQuery } from "gatsby"

function SaleCountdown() {

  const data = useStaticQuery(graphql`
    query cryptoSaleCountdown {
  allCryptoJson {
    edges {
      node {
        cryptoTokenSaleList
      }
    }
  }
}
    `);

    const {cryptoTokenSaleList} = data.allCryptoJson.edges[0].node;

  return (
    <SaleCountdownStyle>
      <div className="site-section token-countdown-section">
        <div className="wrapper">
          <div className="column-row">
          <SaleCountdownSectionOne/>
          <SaleCountdownSectionTwo tokenSaleList={cryptoTokenSaleList}/> 
          </div>
        </div>
        <ShapeRight />
      </div>
    </SaleCountdownStyle>
  )
}

export default SaleCountdown
