import React from "react"
import MarketUpdateStyle from "./market-update.style"
import {
  FaBitcoin,
  FaEthereum,
  FaAirbnb,
  FaHillAvalanche,
} from "react-icons/fa6"
import { SiTether, SiSolana, SiRipple } from "react-icons/si"
import { RiXrpLine } from "react-icons/ri"
import TableItem from "./table-item/table-item"

function MarketUpdate({ tableItems }) {
  return (
    <MarketUpdateStyle>
      <div className="site-section site-market-section">
        <div className="wrapper">
          <div className="column-row">
            <div className="column column-8">
              <header className="section-header">
                <h2 className="site-title site-title-big">Market Update</h2>
              </header>
            </div>
            <div className="column column-4">
              <a href="#" aria-label="See all coins">
                See All Coins
              </a>
            </div>
          </div>
          <div className="column-row">
            <div className="column column-12">
              <div className="market-tables-detail">
                <ul>
                  <li>
                    <a href="#">View All</a>
                  </li>
                  <li>
                    <a href="#">Metaverse</a>
                  </li>
                  <li>
                    <a href="#">Entertainment</a>
                  </li>
                  <li>
                    <a href="#">Energy</a>
                  </li>
                  <li>
                    <a href="#">NFT</a>
                  </li>
                  <li>
                    <a href="#">Gaming</a>
                  </li>
                  <li>
                    <a href="#">Music</a>
                  </li>
                </ul>
                <div className="market-tables-info">
                  <table className="market-table">
                    <thead>
                      <tr>
                        <th scope="col"></th>
                        <th scope="col"> #</th>
                        <th scope="col">Name</th>
                        <th scope="col">Last Price</th>
                        <th scope="col"> 24h %</th>
                        <th scope="col">Market Cap</th>
                        <th scope="col">Last 7 Days</th>
                        <th scope="col"></th>
                      </tr>
                    </thead>
                    <tbody>
                      {tableItems &&
                        tableItems.map(
                          (
                            {
                              coinName,
                              coinSubName,
                              coinLink,
                              coinIcon,
                              lastPrice,
                              percentage,
                              marketCap,
                              graph,
                            },
                            index
                          ) => {
                            return (
                              <TableItem
                                number={index + 1}
                                coinName={coinName}
                                coinSubName={coinSubName}
                                coinLink={coinLink}
                                coinIcon={coinIcon}
                                lastPrice={lastPrice}
                                percentage={percentage}
                                marketCap={marketCap}
                                graph={graph}
                              />
                            )
                          }
                        )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </MarketUpdateStyle>
  )
}

export default MarketUpdate
