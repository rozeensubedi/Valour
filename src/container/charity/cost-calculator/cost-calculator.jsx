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
      <div className="site-section site-cost-section">
        <div className="wrapper">
          <header className="site-header text-center mb-50">
            <span className="sub-title">COST CALCULATOR</span>
            <h3 className="site-title site-title-big">
              Find out the Service Cost
            </h3>
          </header>
          <div className="cost-calculator-container">
            <div className="column-row">
              <div className="column column-12">
                <div className="cost-progress-bar mb-30">
                  <h3 className="site-title site-title-medium mb-20">
                    Days you want to support
                  </h3>
                  <Box
                    sx={{
                      "& .MuiSlider-thumb": {
                        width: 20,
                        height: 20,
                        borderRadius: 0, // Makes the thumb square
                        color: "var(--site-primary-color)",
                      },
                      "& .MuiSlider-track": {
                        height: 8,
                        borderRadius: 0, // Makes the track square
                        color: "var(--site-primary-color)",
                      },
                      "& .MuiSlider-rail": {
                        height: 8,
                        borderRadius: 0, // Makes the rail square
                        color: "var(--site-primary-color)",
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
                <div className="cost-people-number mb-30">
                  <h3 className="site-title site-title-medium mb-20">
                    Number of people you want to help
                  </h3>
                  <div className="cost-number-items">
                    <button
                      onClick={selectPeople}
                      className="select-people"
                    >
                      1 Person
                    </button>
                    <button
                      onClick={selectPeople}
                      className="select-people"
                    >
                      2 People
                    </button>
                    <button
                      onClick={selectPeople}
                      className="select-people"
                    >
                      3 People(Family)
                    </button>
                    <button
                      onClick={selectPeople}
                      className="select-people"
                    >
                      4 People(Family)
                    </button>
                  </div>
                </div>
                <div className="cost-payment-option mb-30">
                  <div className="cost-payment-item">
                    <h3 className="site-title site-title-medium mb-20">
                      Type of payment
                    </h3>
                    <select>
                      <option>Select Option</option>
                      <option>Credit Card</option>
                      <option>Bank Transfer</option>
                      <option>Donation By Hand</option>
                      <option>Paypal</option>
                    </select>
                  </div>
                  <div className="cost-payment-item">
                    <h3 className="site-title site-title-medium mb-20">
                      Support
                    </h3>
                    <select>
                      <option>Local</option>
                      <option>Foreign</option>
                    </select>
                  </div>
                </div>
                <div className="cost-bottom-detail">
                  <div className="cost-payment-detail-item">
                    <FaHandHoldingHeart
                      size={90}
                      color="var(--site-primary-color)"
                    />
                  </div>
                  <div className="cost-payment-detail-item">
                    <span>$200</span>
                    <p>Recommended</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </CostCalculatorStyle>
  )
}

export default CostCalculator
