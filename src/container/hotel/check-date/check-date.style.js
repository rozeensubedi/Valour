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
