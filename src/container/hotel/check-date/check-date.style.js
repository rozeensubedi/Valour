import styled from "styled-components"

const CheckInStyled = styled.div`
  .site-section.site-checkin-section {
    position: absolute;
    bottom: -5.5rem;
    padding: 0;
    width: 100%;
    z-index: 1;
  }
  .checkin-section-content form {
    display: flex;
    flex-wrap: wrap;
    margin-left: -1rem;
    margin-right: -1rem;
    align-items: center;
  }
  .check-from-field {
    width: 20%;
    padding-left: 1rem;
    padding-right: 1rem;
  }
  .checkin-section-content .check-from-field:last-child {
    border: none;
  }
  .check-from-field button {
    font-size: 1.4rem;
    font-weight: 500;
    padding: 2rem;
    text-transform: uppercase;
    width: 100%;
  }
  .checkin-section-content {
    padding: 3rem;
    color: var(--site-alt-text-color);
    background: #53624e;
  }
  @media only screen and (max-width: 1200px) {
    .check-from-field {
      width: 50%;
    }
    .checkin-section-content form {
      row-gap: 2rem;
    }
    .checkin-section-content .check-from-field:last-child {
      width: 100%;
    }
    .site-section.site-checkin-section {
      bottom: -13rem;
    }
  }
  @media only screen and (max-width: 767px) {
    .site-section.site-checkin-section {
      position: relative;
      bottom: 0;
    }
  }
  @media only screen and (max-width: 567px) {
    .check-from-field {
      width: 100%;
    }
  }
`

export default CheckInStyled
