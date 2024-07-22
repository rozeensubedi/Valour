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
    gap: 3rem;
    align-items: center;
  }
  .check-from-field {
    width: 20%;
  }
  .checkin-section-content .check-from-field {
    display: flex;
    gap: 1rem;
    align-items: center;
    justify-content: space-between;
    padding: 1.3rem 2rem;
    border: 0.1rem solid var(--site-primary-color);
  }
  .check-from-field label,
  .check-from-field input,
  .check-from-field select:not(:hover) {
    width: 50%;
    border: none;
    padding: 0;
    background: transparent;
    color: var(--site-alt-text-color);
  }
  .checkin-section-content .check-from-field:last-child {
    border: none;
    padding: 0;
  }
  .check-from-field button {
    font-size: 1.4rem;
  }
  .checkin-section-content {
    padding: 3rem;
    color: var(--site-alt-text-color);
    background: #53624e;
  }
`

export default CheckInStyled
