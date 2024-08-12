import React from "react"
import CostCalculatorStyle from "./cost-calculator.style"
import Box from "@mui/material/Box"
import Slider from "@mui/material/Slider"
import { FaHandHoldingHeart } from "react-icons/fa"

function valuetext(value) {
  return `${value}°C`
}

function CostCalculator() {
  const selectPeople = e => {
    const selectPeopleAllBtns = document.querySelectorAll(".select-people")

    // Remove 'selected-btn' class from all buttons
    selectPeopleAllBtns.forEach(btn => {
      btn.classList.remove("selected-btn")
    })

    // Add 'selected-btn' class to the clicked button
    e.target.classList.add("selected-btn")
  }

  return (
    <CostCalculatorStyle>
      <div className="site-section">
        <div className="wrapper">
          <h3 className="site-title site-title-big mb-30">
            Find out the Service Cost
          </h3>
          <div className="cost-calculator-container">
            <div className="column-row">
              <div className="column column-12 mb-20">
                <p>Days you want to support</p>
                <Box
                  sx={{
                    "& .MuiSlider-thumb": {
                      width: 24,
                      height: 24,
                      borderRadius: 0, // Makes the thumb square
                      color: "var(--site-primary-color)"
                    },
                    "& .MuiSlider-track": {
                      height: 8,
                      borderRadius: 0, // Makes the track square
                      color: "var(--site-primary-color)"

                    },
                    "& .MuiSlider-rail": {
                      height: 8,
                      borderRadius: 0, // Makes the rail square
                      color: "var(--site-primary-color)"

                    },
                  }}
                >
                  <Slider
                    aria-label="Temperature"
                    defaultValue={30}
                    getAriaValueText={valuetext}
                    color="secondary"
                    valueLabelDisplay="on" // Display the value label
                  />
                </Box>
              </div>
            </div>
            <p>Number of people you want to help</p>
            <div className="no-of-people-items mb-30">
              <button
                onClick={selectPeople}
                className="select-people select-people-1"
              >
                1 Person
              </button>
              <button
                onClick={selectPeople}
                className="select-people select-people-2"
              >
                2 People
              </button>
              <button
                onClick={selectPeople}
                className="select-people select-people-3"
              >
                3 People(Family)
              </button>
              <button
                onClick={selectPeople}
                className="select-people select-people-4"
              >
                4 People(Family)
              </button>
            </div>
            <div className="column-row">
              <div className="column column-6 column-md-12 column-sm-12">
                <p>Type of payment</p>
                <select>
                  <option>Select Option</option>
                  <option>Credit Card</option>
                  <option>Bank Transfer</option>
                  <option>Donation By Hand</option>
                  <option>Paypal</option>
                </select>
              </div>
              <div className="column column-6 column-md-12 column-sm-12">
                <p>Support</p>
                <select>
                  <option>Local</option>
                  <option>Foreign</option>
                </select>
              </div>
            </div>
            <div className="bottom-area">
              <div className="column-row">
                <div className="column column-8 column-md-12 column-sm-12">
                  <FaHandHoldingHeart
                    size={100}
                    color="var(--site-primary-color)"
                  />
                </div>
                <div className="column column-4 column-md-12 column-sm-12">
                  <span className="final-price">$200</span>
                  <p>Recommended</p>
                </div>
              </div>
            </div>
            <a></a>
          </div>
        </div>
      </div>
    </CostCalculatorStyle>
  )
}

export default CostCalculator
