import React, { useState } from "react"
import BookingSearchStyle from "./booking-search.style"
import { FaLocationDot, FaPersonSwimming } from "react-icons/fa6"
import { MdDateRange, MdOutlineFlight } from "react-icons/md"
import { RiSearch2Line } from "react-icons/ri"
import BookingSearchItem from "./booking-search-item/booking-search-item"

function BookingSearch() {
  const [fromState, setFromState] = useState({
    location: "",
    activity: "",
    dateFrom: "",
    tourType: "",
  });
  

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFromState((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  return (
    <BookingSearchStyle aria-label="Booking Search">
      <div className="site-section section-spacing-medium site-booking-search">
        <div className="wrapper">
          <div className="booking-search-content">
            <form action="" className="booking-search-info">
              <BookingSearchItem
                title="Location"
                icon={<FaLocationDot size={20} />}
              >
                <select value={fromState.location} onChange={handleChange} name="location">
                  <option value="" disabled hidden>Where To Next?</option>
                  <option value="canada">Canada</option>
                  <option value="emirates3">Brazil</option>
                  <option value="europe">Europe</option>
                  <option value="france">France</option>
                  <option value="london">London</option>
                  <option value="italty">Italy</option>
                  <option value="new-york">New York</option>
                </select>
              </BookingSearchItem>
              <BookingSearchItem
                title="Activity"
                icon={<FaPersonSwimming size={20} />}
              >
                <select value={fromState.activity} onChange={handleChange} name="activity">
                  <option value="" disabled hidden>Select Activity</option>
                  <option value="boating">Boating</option>
                  <option value="city-tour">City Tour</option>
                  <option value="kayaking">Kayaking</option>
                  <option value="nayagra-falls">Niagara Falls</option>
                </select>
              </BookingSearchItem>
              <BookingSearchItem
                title="Date From"
                icon={<MdDateRange size={20} />}
              >
                <input type="date" placeholder="Select Date" value={fromState.dateFrom} onChange={handleChange} name="dateFrom"></input>
              </BookingSearchItem>
              <BookingSearchItem
                title="Tour"
                icon={<MdOutlineFlight size={25} />}
              >
                <select value={fromState.tourType} onChange={handleChange} name="tourType">
                  <option value="" disabled hidden>Select Type</option>
                  <option value="luxury">Luxury</option>
                  <option value="premium">Premium</option>
                  <option value="standard">Standard</option>
                </select>
              </BookingSearchItem>

              <div className="booking-search-items">
                <button type="submit" aria-label="Search">
                  <RiSearch2Line size={25} aria-hidden="true" />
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
