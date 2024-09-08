import React from "react"
import CounterStyle from "./counter.style"
import { graphql, useStaticQuery } from "gatsby"

function Counter() {
  const data = useStaticQuery(graphql`
    query portfolioCounter {
      allPortfolioJson {
        edges {
          node {
            portfolioCounter {
              text
              counterNumber
            }
          }
        }
      }
    }
  `)

  const { portfolioCounter } = data.allPortfolioJson.edges[0].node

  return (
    <CounterStyle>
      <div className="site-section site-counter-section">
        <div className="wrapper">
          <div className="column-row">
            {portfolioCounter &&
              portfolioCounter.map(({ text, counterNumber }, index) => {
                console.log(text);
                return (
                  <div
                    key={`${text}-${index}`}
                    className="column column-3 column-md-4 column-sm-6 column-xs-12 mb-md-30 mb-sm-30"
                  >
                    <div className="counter-section-content">
                      <div className="counter-number">{counterNumber}</div>
                      <div
                        className="counter-title"
                        dangerouslySetInnerHTML={{
                          __html:  text,
                        }}
                      ></div>
                    </div>
                  </div>
                )
              })}
          </div>
        </div>
      </div>
    </CounterStyle>
  )
}

export default Counter
