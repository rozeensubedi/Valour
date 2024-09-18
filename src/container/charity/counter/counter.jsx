import React, { useState, useRef, useEffect } from "react";
import CounterStyle from "./counter.style";
import { graphql, useStaticQuery } from "gatsby";
import { socialIcons } from "../../../common/data/social-icons";
import CountUp from "react-countup";

// Creating custom hook to handle visibility sensor logic
function useVisibilitySensor(onChange) {
  const ref = useRef();

  useEffect(() => {
    const element = ref.current; // Copy ref.current to a variable
    const observer = new IntersectionObserver(
      ([entry]) => onChange(entry.isIntersecting),
      { threshold: 0.1 } // Adjust the threshold as need
    );

    if (element) {
      observer.observe(element);
    }

    return () => {
      if (element) {
        observer.unobserve(element);
      }
    };
  }, [onChange]);

  return ref;
}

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
  `);

  const { charityCounter } = data.allCharityJson.edges[0].node;

  // State to manage visibility
  const [isVisible, setIsVisible] = useState(false);
  const visibilityRef = useVisibilitySensor(setIsVisible);

  return (
    <CounterStyle>
      <div className="site-section site-counter-section">
        <div className="wrapper">
          <div className="column-row">
            {charityCounter &&
              charityCounter.map(({ number, text, icon }, index) => {
                let Icon = socialIcons[icon.text];
                return (
                  <article
                    key={`${icon.text}-${index}`}
                    className="column column-3 column-sm-6 column-xs-12 mb-sm-40"
                  >
                    <div className="counter-items-list" ref={visibilityRef}>
                      {Icon ? (
                        <Icon color={icon.color} size={icon.size} />
                      ) : null}

                      <h3 className="site-title site-title-large">
                        <CountUp end={number} start={isVisible ? 0 : number} duration={2}>
                          {({ countUpRef }) => (
                            <span ref={countUpRef} />
                          )}
                        </CountUp>
                      </h3>
                      <p>{text}</p>
                    </div>
                  </article>
                );
              })}
          </div>
        </div>
      </div>
    </CounterStyle>
  );
}

export default Counter;







































