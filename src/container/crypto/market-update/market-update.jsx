import React from 'react'
import MarketUpdateStyle from './market-update.style'
import { FaRegStar } from "react-icons/fa"
import { FaBitcoin, FaEthereum, FaAirbnb, FaHillAvalanche } from "react-icons/fa6"
import { SiTether, SiSolana, SiRipple } from "react-icons/si"
import { RiXrpLine } from "react-icons/ri"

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
              <a href="">See All Coins</a>
            </div>
          </div>
          <div className="column-row">
            <div className="column column-12">
              <div className="market-tables-detail">
                <ul>
                  <li>
                    <a href="">View All</a>
                  </li>
                  <li>
                    <a href="">Metaverse</a>
                  </li>
                  <li>
                    <a href="">Entertainment</a>
                  </li>
                  <li>
                    <a href="">Energy</a>
                  </li>
                  <li>
                    <a href="">NFT</a>
                  </li>
                  <li>
                    <a href="">Gaming</a>
                  </li>
                  <li>
                    <a href="">Music</a>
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
                      <tr>
                        <td className="table-icons">
                          <FaRegStar />
                        </td>
                        <td className="table-number">1</td>
                        <td className="table-name">
                          <a href="">
                            <span className="table-name-icon">
                              <FaBitcoin size={20} color="#f7931a" />
                            </span>
                            <span className="table-main-name">Bitcoin</span>
                            <span className="table-sub-name">BTC</span>
                          </a>
                        </td>
                        <td className="tabel-price">$56,623.54</td>
                        <td className="table-percentage-up">+1.45%</td>
                        <td className="table-cap">$880,423,640,582</td>
                        <td className="table-graph-up">graph image</td>
                        <td className="table-button">
                          <a href="">Trade</a>
                        </td>
                      </tr>
                      <tr>
                        <td className="table-icons">
                          <FaRegStar />
                        </td>
                        <td className="table-number">2</td>
                        <td className="table-name">
                          <a href="">
                            <span className="table-name-icon">
                              <FaEthereum size={20} color="#555abe" />
                            </span>
                            <span className="table-main-name">Ethereum</span>
                            <span className="table-sub-name">ETH</span>
                          </a>
                        </td>
                        <td className="tabel-price">$56,623.54</td>
                        <td className="table-percentage-down">-5.12%</td>
                        <td className="table-cap">$880,423,640,582</td>
                        <td className="table-graph-down">graph image</td>
                        <td className="table-button">
                          <a href="">Trade</a>
                        </td>
                      </tr>
                      <tr>
                        <td className="table-icons">
                          <FaRegStar />
                        </td>
                        <td className="table-number">3</td>
                        <td className="table-name">
                          <a href="">
                            <span className="table-name-icon">
                              <FaAirbnb size={20} color="#eed671" />
                            </span>
                            <span className="table-main-name">BNB</span>
                            <span className="table-sub-name">BNB/USD</span>
                          </a>
                        </td>
                        <td className="tabel-price">$56,623.54</td>
                        <td className="table-percentage-down">-3.75%</td>
                        <td className="table-cap">$880,423,640,582</td>
                        <td className="table-graph-down">graph image</td>
                        <td className="table-button">
                          <a href="">Trade</a>
                        </td>
                      </tr>
                      <tr>
                        <td className="table-icons">
                          <FaRegStar />
                        </td>
                        <td className="table-number">4</td>
                        <td className="table-name">
                          <a href="">
                            <span className="table-name-icon">
                              <SiTether size={20} color="#1ba27a" />
                            </span>
                            <span className="table-main-name">Tether</span>
                            <span className="table-sub-name">USDT/USD</span>
                          </a>
                        </td>
                        <td className="tabel-price">$56,623.54</td>
                        <td className="table-percentage-up">+1.45%</td>
                        <td className="table-cap">$880,423,640,582</td>
                        <td className="table-graph-up">graph image</td>
                        <td className="table-button">
                          <a href="">Trade</a>
                        </td>
                      </tr>
                      <tr>
                        <td className="table-icons">
                          <FaRegStar />
                        </td>
                        <td className="table-number">5</td>
                        <td className="table-name">
                          <a href="">
                            <span className="table-name-icon">
                              <SiSolana size={20} color="#555abe" />
                            </span>
                            <span className="table-main-name">Solana</span>
                            <span className="table-sub-name">SOL</span>
                          </a>
                        </td>
                        <td className="tabel-price">$56,623.54</td>
                        <td className="table-percentage-up">+1.45%</td>
                        <td className="table-cap">$880,423,640,582</td>
                        <td className="table-graph-up">graph image</td>
                        <td className="table-button">
                          <a href="">Trade</a>
                        </td>
                      </tr>
                      <tr>
                        <td className="table-icons">
                          <FaRegStar />
                        </td>
                        <td className="table-number">6</td>
                        <td className="table-name">
                          <a href="">
                            <span className="table-name-icon">
                              <RiXrpLine size={20} color="#f7931a" />
                            </span>
                            <span className="table-main-name">XRP</span>
                            <span className="table-sub-name">XRP</span>
                          </a>
                        </td>
                        <td className="tabel-price">$56,623.54</td>
                        <td className="table-percentage-down">-2.22%</td>
                        <td className="table-cap">$880,423,640,582</td>
                        <td className="table-graph-down">graph image</td>
                        <td className="table-button">
                          <a href="">Trade</a>
                        </td>
                      </tr>
                      <tr>
                        <td className="table-icons">
                          <FaRegStar />
                        </td>
                        <td className="table-number">7</td>
                        <td className="table-name">
                          <a href="">
                            <span className="table-name-icon">
                              <SiRipple size={20} color="#ffde50" />
                            </span>
                            <span className="table-main-name">Cardano</span>
                            <span className="table-sub-name">ADA</span>
                          </a>
                        </td>
                        <td className="tabel-price">$56,623.54</td>
                        <td className="table-percentage-up">+0.8%</td>
                        <td className="table-cap">$880,423,640,582</td>
                        <td className="table-graph-up">graph image</td>
                        <td className="table-button">
                          <a href="">Trade</a>
                        </td>
                      </tr>
                      <tr>
                        <td className="table-icons">
                          <FaRegStar />
                        </td>
                        <td className="table-number">8</td>
                        <td className="table-name">
                          <a href="">
                            <span className="table-name-icon">
                              <FaHillAvalanche size={20} color="#555abe" />
                            </span>
                            <span className="table-main-name">Avalanche</span>
                            <span className="table-sub-name">AVAX</span>
                          </a>
                        </td>
                        <td className="tabel-price">$56,623.54</td>
                        <td className="table-percentage-up">+1.41%</td>
                        <td className="table-cap">$880,423,640,582</td>
                        <td className="table-graph-up">graph image</td>
                        <td className="table-button">
                          <a href="">Trade</a>
                        </td>
                      </tr>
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