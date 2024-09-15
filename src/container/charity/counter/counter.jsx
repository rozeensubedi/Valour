import React from "react"
import CounterStyle from "./counter.style"
import { graphql, useStaticQuery } from "gatsby"
import { socialIcons } from "../../../common/data/social-icons"
import CountUp from "react-countup"
import VisibilitySensor from 'react-visibility-sensor';


function Counter() {
  const data = useStaticQuery(graphql`
    query charityCounter {
      allCharityJson {
        edges {
          node {
            charityCounter {
              icon {
                color
                size
                text
              }
              number
              text
            }
          }
        }
      }
    }
  `)

  const { charityCounter } = data.allCharityJson.edges[0].node

  return (
    <CounterStyle>
      <div className="site-section site-counter-section">
        <div className="wrapper">
          <div className="column-row">
            {charityCounter &&
              charityCounter.map(({ number, text, icon }, index) => {
                let Icon = socialIcons[icon.text]
                return (
                  <article
                    key={`${icon.text}-${index}`}
                    className="column column-3 column-sm-6 column-xs-12 mb-sm-40"
                  >
                    {" "}
                    <div className="counter-items-list">
                      {/* {icon} */}
                      {Icon ? (
                        <Icon color={icon.color} size={icon.size} />
                      ) : null}

                      <h3 className="site-title site-title-large">
                        <CountUp end={number}>
                          {({ countUpRef, start }) => (
                            <VisibilitySensor onChange={start} delayedCall>
                              <span ref={countUpRef} />
                            </VisibilitySensor>
                          )}
                        </CountUp>
                      </h3>
                      <p>{text}</p>
                    </div>
                  </article>
                )
              })}
          </div>
        </div>
      </div>
    </CounterStyle>
  )
}

export default Counter





































// import React from "react"
// import CounterStyle from "./counter.style"
// import { graphql, useStaticQuery } from "gatsby"
// import { socialIcons } from "../../../common/data/social-icons"
// import CountUp from "react-countup"
// import VisibilitySensor from 'react-visibility-sensor';


// function Counter() {
//   const data = useStaticQuery(graphql`
//     query charityCounter {
//       allCharityJson {
//         edges {
//           node {
//             charityCounter {
//               icon {
//                 color
//                 size
//                 text
//               }
//               number
//               text
//             }
//           }
//         }
//       }
//     }
//   `)

//   const { charityCounter } = data.allCharityJson.edges[0].node

//   return (
//     <CounterStyle>
//       <div className="site-section site-counter-section">
//         <div className="wrapper">
//           <div className="column-row">
//             {charityCounter &&
//               charityCounter.map(({ number, text, icon }, index) => {
//                 let Icon = socialIcons[icon.text]
//                 return (
//                   <article
//                     key={`${icon.text}-${index}`}
//                     className="column column-3 column-sm-6 column-xs-12 mb-sm-40"
//                   >
//                     {" "}
//                     <div className="counter-items-list">
//                       {/* {icon} */}
//                       {Icon ? (
//                         <Icon color={icon.color} size={icon.size} />
//                       ) : null}

//                       <h3 className="site-title site-title-large">
//                         <CountUp end={number}>
//                           {({ countUpRef, start }) => (
//                             <VisibilitySensor onChange={start} delayedCall>
//                               <span ref={countUpRef} />
//                             </VisibilitySensor>
//                           )}
//                         </CountUp>
//                       </h3>
//                       <p>{text}</p>
//                     </div>
//                   </article>
//                 )
//               })}
//           </div>
//         </div>
//       </div>
//     </CounterStyle>
//   )
// }

// export default Counter
