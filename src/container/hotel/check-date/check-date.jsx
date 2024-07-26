import React from "react"
import CheckInStyled from "./check-date.style"
import CheckItem from "./check-item/check-item"

function CheckIn() {
  return (
    <CheckInStyled>
      <div className="site-section site-checkin-section">
        <div className="wrapper">
          <div className="checkin-section-content">
            <form>
              <CheckItem labelName={"Check In"} htmlFor={"check-in-date"}>
                <input
                  type="date"
                  id="check-in-date"
                  name="check-in-date"
                ></input>
              </CheckItem>
              <CheckItem labelName={"Check Out"} htmlFor={"check-out-date"}>
                <input
                  type="date"
                  id="check-out-date"
                  name="check-out-date"
                ></input>
              </CheckItem>
              <CheckItem labelName={"Adults"} htmlFor={"adults"}>
                <select
                  id="adults"
                  name="adults"
                  className="from-items"
                  placeholder="Adults"
                >
                  <option value="1">1</option>
                  <option value="2">2</option>
                  <option value="3">3</option>
                  <option value="3">4</option>
                  <option value="3">5</option>
                </select>
              </CheckItem>
              <CheckItem labelName={"Children"} htmlFor={"children"}>
                <select
                  id="children"
                  name="children"
                  className="from-items"
                  placeholder="childern"
                >
                  <option value="1">1</option>
                  <option value="2">2</option>
                  <option value="3">3</option>
                  <option value="3">4</option>
                  <option value="3">5</option>
                </select>
              </CheckItem>

              <div className="check-from-field">
                <button>CHECK AVAILABILITY</button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </CheckInStyled>
  )
}

export default CheckIn
