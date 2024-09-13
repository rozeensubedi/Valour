import React, { useState } from "react"
import CostCalculatorStyle from "./cost-calculator.style"
import Box from "@mui/material/Box"
import Slider from "@mui/material/Slider"
import { FaHandHoldingHeart } from "react-icons/fa"

function valuetext(value) {
  return `${value}°C`
}

function CostCalculator() {
  const [days, setDays] = useState(30)
  const [people, setPeople] = useState("1 Person")
  const [paymentType, setPaymentType] = useState("Select Option")
  const [supportType, setSupportType] = useState("Local")

  const handleDaysChange = (event, newValue) => {
    setDays(newValue)
  }

  const handlePeopleChange = e => {
    setPeople(e.target.textContent)
  }

  const handlePaymentChange = e => {
    setPaymentType(e.target.value)
  }

  const handleSupportChange = e => {
    setSupportType(e.target.value)
  }

  const calculateCost = () => {
    // Example calculation, adjust as needed
    return days * 10 // Assuming $10 per day
  }

  return (
    <CostCalculatorStyle>
      <div className="site-section site-cost-section">
        <div className="wrapper">
          <header className="section-header section-header-center">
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
                      aria-label="Days"
                      value={days}
                      onChange={handleDaysChange}
                      getAriaValueText={valuetext}
                      valueLabelDisplay="on"
                      min={1}
                      max={365}
                      step={1}
                    />
                  </Box>
                </div>
                <div className="cost-people-number mb-30">
                  <h3 className="site-title site-title-medium mb-20">
                    Number of people you want to help
                  </h3>
                  <div className="cost-number-items">
                  {["1 Person", "2 People", "3 People (Family)", "4 People (Family)"].map(option => (
                      <button
                        key={option}
                        onClick={handlePeopleChange}
                        className={`select-people ${people === option ? "selected-btn" : ""}`}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="cost-payment-option mb-30">
                  <div className="cost-payment-item">
                    <h3 className="site-title site-title-medium mb-20">
                      Type of payment
                    </h3>
                    <label htmlFor="payment-select" hidden>Type of payment</label>
                    <select id="payment-select" value={paymentType} onChange={handlePaymentChange}>
                      <option disabled  hidden  >Select Option</option>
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
                    <label htmlFor="handle-support" hidden>Support</label>

                    <select id="handle-support" value={supportType} onChange={handleSupportChange}>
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
                  <span>${calculateCost()}</span>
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
