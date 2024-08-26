import React from "react"
import DestinationStyle from "./top-destination.style"
import TopDestinationItem from "./top-destination-item/top-destination-item"

function Destination({ topDestinations }) {
  return (
    <DestinationStyle aria-label="top-destination">
      <div className="site-section section-spacing-medium site-top-destination">
        <div className="wrapper">
          <header className="section-header section-header-center">
            <span className="sub-title">Get to know us</span>
            <h2 className="site-title site-title-big">Explore Top Destinations</h2>
          </header>
          <div className="column-row">
            {topDestinations &&
              topDestinations.map(
                ({ image, destination, days, price }, index) => {
                  return (
                    <div
                      key={`${destination}-${index}`}
                      className="column column-4 column-sm-6 column-xs-12 mb-sm-30"
                    >
                      <TopDestinationItem
                        image={image}
                        destination={destination}
                        days={days}
                        price={price}
                      />
                    </div>
                  )
                }
              )}
          </div>
        </div>
      </div>
    </DestinationStyle>
  )
}

export default Destination
