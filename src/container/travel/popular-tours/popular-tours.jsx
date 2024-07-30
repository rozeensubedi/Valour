import React from "react"
import PopularToursStyle from "./popular-tours.style"
import { Link } from "gatsby"
import { FaArrowRightLong } from "react-icons/fa6";
import PopularTourItem from "./popular-tour-item/popular-tour-item"

function PopularTours() {
  return (
    <PopularToursStyle>
      <div className="wrapper popular-tours-wrapper">
        <h3 className="site-title site-title-big mb-10">Popular Tours</h3>
        <Link to="/">
          <span className="link-text">View All Popular Tours</span>
          <FaArrowRightLong />

        </Link>
        <div className="popular-tours-wrapper column-row">
          <PopularTourItem/>
          <PopularTourItem/>
          <PopularTourItem/>
        </div>
      </div>
    </PopularToursStyle>
  )
}

export default PopularTours
