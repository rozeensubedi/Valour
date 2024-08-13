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

function MarketUpdate() {
  return (
    <MarketUpdateStyle>
      <div className="site-section site-market-section">
        <div className="wrapper">
          <div className="column-row">
            <div className="column column-8">
              <h2 className="site-title site-title-big">Market Update</h2>
            </div>
            <div className="column column-4">
              <a href="#"  aria-label="See all coins">See All Coins</a>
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
                      <TableItem
                        number={1}
                        coinName="Bitcoin"
                        coinSubName="BTC"
                        coinLink={"#"}
                        coinIcon={<FaBitcoin size={20} color="#f7931a" />}
                        lastPrice="$56,623.54"
                        percentage="+1.45%"
                        marketCap="$880,423,640,582"
                        graph={"graph image"}
                      />
                      <TableItem
                        number={2}
                        coinName="Ethereum"
                        coinSubName="ETH"
                        coinLink={"#"}
                        coinIcon={<FaEthereum size={20} color="#555abe" />}
                        lastPrice="$56,623.54"
                        percentage="-5.12%"
                        marketCap="$880,423,640,582"
                        graph={"graph image"}
                      />
                      <TableItem
                        number={2}
                        coinName="BNB"
                        coinSubName="BNB/UDS"
                        coinLink={"#"}
                        coinIcon={<FaAirbnb size={20} color="#eed671" />}
                        lastPrice="$56,623.54"
                        percentage="-3.75%"
                        marketCap="$880,423,640,582"
                        graph={"graph image"}
                      />
                      <TableItem
                        number={2}
                        coinName="Tether"
                        coinSubName="USDT/USD"
                        coinLink={"#"}
                        coinIcon={<SiTether size={20} color="#1ba27a" />}
                        lastPrice="$56,623.54"
                        percentage="+1.45%"
                        marketCap="$880,423,640,582"
                        graph={"graph image"}
                      />
                      <TableItem
                        number={2}
                        coinName="Solana"
                        coinSubName="SOL"
                        coinLink={"#"}
                        coinIcon={<SiSolana size={20} color="#555abe" />}
                        lastPrice="$56,623.54"
                        percentage="+1.45%"
                        marketCap="$880,423,640,582"
                        graph={"graph image"}
                      />
                      <TableItem
                        number={2}
                        coinName="XRP"
                        coinSubName="XRP"
                        coinLink={"#"}
                        coinIcon={<RiXrpLine size={20} color="#f7931a" />}
                        lastPrice="$56,623.54"
                        percentage="-2.22%"
                        marketCap="$880,423,640,582"
                        graph={"graph image"}
                      />
                      <TableItem
                        number={2}
                        coinName="Cardano"
                        coinSubName="ADA"
                        coinLink={"#"}
                        coinIcon={<SiRipple size={20} color="#ffde50" />}
                        lastPrice="$56,623.54"
                        percentage="+0.8%"
                        marketCap="$880,423,640,582"
                        graph={"graph image"}
                      />
                      <TableItem
                        number={2}
                        coinName="Avalanche"
                        coinSubName="AVAX"
                        coinLink={"#"}
                        coinIcon={<FaHillAvalanche size={20} color="#555abe" />}
                        lastPrice="$56,623.54"
                        percentage="+1.41%"
                        marketCap="$880,423,640,582"
                        graph={"graph image"}
                      />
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
