import React from "react"
import CheckInStyled from "./check-date.style"

function CheckIn() {
  return (
    <CheckInStyled>
      <div className="site-section site-checkin-section">
        <div className="wrapper">
          <div className="checkin-section-content">
            <form>
              <div className="check-from-field">
                <label htmlFor="hildren">Check in</label>
                <input type="month"></input>
              </div>
              <div className="check-from-field">
                <label htmlFor="hildren">Check out</label>
                <input type="month"></input>
              </div>
              <div className="check-from-field">
                <label htmlFor="">Adults</label>
                <select
                  id="adults"
                  name="adults"
                  className="from-items"
                  placeholder="Adults"
                >
                  <option value="1">1</option>
                  <option value="2">2</option>
                  <option value="3">3</option>
                </select>
              </div>
              <div className="check-from-field">
                <label htmlFor="hildren">Children</label>
                <select
                  id="children"
                  name="children"
                  className="from-items"
                  placeholder="childern"
                >
                  <option value="1">1</option>
                  <option value="2">2</option>
                  <option value="3">3</option>
                </select>
              </div>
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
