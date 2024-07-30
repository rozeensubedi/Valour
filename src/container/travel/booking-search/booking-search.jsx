import React from 'react'
import BookingSearchStyle from './booking-search.style'
import { FaLocationDot, FaPersonSwimming } from "react-icons/fa6"
import { MdDateRange, MdOutlineFlight } from "react-icons/md"
import { RiSearch2Line } from "react-icons/ri"

function BookingSearch() {
  return (
    <BookingSearchStyle>
      <div className="site-section site-booking-search">
        <div className="wrapper">
          <div className="booking-search-content">
            <form action="" className="booking-search-info">
              <div className="booking-search-items">
                <h3 className="site-title site-title-medium">Location</h3>
                <span className="booking-icons">
                  <FaLocationDot size={20} />
                </span>
                <select>
                  <option value="">Where To Next?</option>
                  <option value="canada">Canada</option>
                  <option value="emirates3">Emirates</option>
                  <option value="europe">Europe</option>
                  <option value="france">France</option>
                  <option value="london">London</option>
                  <option value="italty">Italty</option>
                  <option value="new-york">New York</option>
                </select>
              </div>
              <div className="booking-search-items">
                <h3 className="site-title site-title-medium">Activity</h3>
                <span className="booking-icons">
                  <FaPersonSwimming size={20} />
                </span>
                <select>
                  <option value="">Select Activity</option>
                  <option value="boating">Boating</option>
                  <option value="city-tour">City Tour</option>
                  <option value="kayaking">Kayaking</option>
                  <option value="nayagra-falls">Nayagra Falls</option>
                </select>
              </div>
              <div className="booking-search-items">
                <h3 className="site-title site-title-medium">Date Form</h3>
                <span className="booking-icons">
                  <MdDateRange size={20} />
                </span>
                <input type="date" placeholder="Select Date" value=""></input>
              </div>
              <div className="booking-search-items">
                <h3 className="site-title site-title-medium">Tour</h3>
                <span className="booking-icons">
                  <MdOutlineFlight size={25} />
                </span>
                <select>
                  <option value="">Select Type</option>
                  <option value="luxury">Luxury</option>
                  <option value="premium">Premium</option>
                  <option value="standard">Standard</option>
                </select>
              </div>
              <div className="booking-search-items">
                <button type="submit">
                  <RiSearch2Line size={25} />
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </BookingSearchStyle>
  )
}

export default BookingSearch