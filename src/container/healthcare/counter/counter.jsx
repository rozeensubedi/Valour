import React from "react"
import CounterItem from "./counter-item"
import CounterItemStyleWrapper from "./counter.style"
import { graphql, useStaticQuery } from "gatsby"

function Counter() {
  const data = useStaticQuery(graphql`
    query healthcareCounter {
      allHealthcareJson {
        edges {
          node {
            healthcareCounterContent {
              number
              suffix
              text
            }
          }
        }
      }
    }
  `)

  console.log(data)

  const { healthcareCounterContent } = data.allHealthcareJson.edges[0].node

  return (
    <CounterItemStyleWrapper>
      <div className="site-section site-counter-section">
        <div className="wrapper">
          <div className="counter-wrapper">
            <div className="column-row">
              {healthcareCounterContent &&
                healthcareCounterContent.map(
                  ({ number, suffix, text }, index) => {
                    return (
                      <CounterItem
                        key={`healthcareCounterContentItem${index}`}
                        number={number}
                        suffix={suffix}
                        text={text}
                      />
                    )
                  }
                )}
            </div>
          </div>
        </div>
      </div>
    </CounterItemStyleWrapper>
  )
}

export default Counter
