import React from "react"
import MarketUpdateStyle from "./market-update.style"
import TableItem from "./table-item/table-item"
import { graphql, useStaticQuery } from "gatsby"
import { getImage } from "gatsby-plugin-image"

function MarketUpdate() {
  const data = useStaticQuery(graphql`
    query cryptoMarketUpdate {
      allCryptoJson {
        edges {
          node {
            cryptoTableItems {
              coinIcon {
                color
                icon
                size
              }
              coinLink
              coinName
              coinSubName
              lastPrice
              marketCap
              percentage
              graph {
                childImageSharp {
                  gatsbyImageData
                }
              }
            }
          }
        }
      }
    }
  `)
  const { cryptoTableItems } = data.allCryptoJson.edges[0].node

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
                    <button
                      onClick={e => {
                        let prevSelected =
                          document.querySelectorAll(`.selected-tag`)
                        prevSelected.forEach(element => {
                          element.classList.remove("selected-tag")
                        })
                        e.target.classList.add("selected-tag")
                      }}
                      className="button-small selected-tag"
                    >
                      View All
                    </button>
                  </li>
                  <li>
                    <button
                      onClick={e => {
                        let prevSelected =
                          document.querySelectorAll(`.selected-tag`)
                        prevSelected.forEach(element => {
                          element.classList.remove("selected-tag")
                        })
                        e.target.classList.add("selected-tag")
                      }}
                      className="button-small"
                    >
                      Metaverse
                    </button>
                  </li>
                  <li>
                    <button
                      onClick={e => {
                        let prevSelected =
                          document.querySelectorAll(`.selected-tag`)
                        prevSelected.forEach(element => {
                          element.classList.remove("selected-tag")
                        })
                        e.target.classList.add("selected-tag")
                      }}
                      className="button-small"
                    >
                      Entertainment
                    </button>
                  </li>
                  <li>
                    <button
                      onClick={e => {
                        let prevSelected =
                          document.querySelectorAll(`.selected-tag`)
                        prevSelected.forEach(element => {
                          element.classList.remove("selected-tag")
                        })
                        e.target.classList.add("selected-tag")
                      }}
                      className="button-small"
                    >
                      Energy
                    </button>
                  </li>
                  <li>
                    <button
                      onClick={e => {
                        let prevSelected =
                          document.querySelectorAll(`.selected-tag`)
                        prevSelected.forEach(element => {
                          element.classList.remove("selected-tag")
                        })
                        e.target.classList.add("selected-tag")
                      }}
                      className="button-small"
                    >
                      NFT
                    </button>
                  </li>
                  <li>
                    <button
                      onClick={e => {
                        let prevSelected =
                          document.querySelectorAll(`.selected-tag`)
                        prevSelected.forEach(element => {
                          element.classList.remove("selected-tag")
                        })
                        e.target.classList.add("selected-tag")
                      }}
                      className="button-small"
                    >
                      Gaming
                    </button>
                  </li>
                  <li>
                    <button
                      onClick={e => {
                        let prevSelected =
                          document.querySelectorAll(`.selected-tag`)
                        prevSelected.forEach(element => {
                          element.classList.remove("selected-tag")
                        })
                        e.target.classList.add("selected-tag")
                      }}
                      className="button-small"
                    >
                      Music
                    </button>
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
                      {cryptoTableItems &&
                        cryptoTableItems.map(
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
                            const newImage = getImage(graph.childImageSharp)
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
                                graph={newImage}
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
