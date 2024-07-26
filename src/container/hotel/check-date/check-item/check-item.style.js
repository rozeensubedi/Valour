import styled from "styled-components"

const CheckItemStyle = styled.div`
  .check-from-items {
    display: flex;
    gap: 1rem;
    align-items: center;
    justify-content: space-between;
    padding: 1.3rem 1rem;
    border: 0.1rem solid var(--site-primary-color);
  }
  label,
  input,
  select {
    width: 50% !important;
    border: none !important;
    outline: none !important;
    padding: 0 !important;
    font-family: var(--site-font-family-general);
    background: transparent !important;
    color: var(--site-alt-text-color);
    margin: 0;
  }
  select:hover {
    color: var(--site-text-color);
  }
  input[type="date"]::-webkit-calendar-picker-indicator {
    filter: invert(1);
  }
`

export default CheckItemStyle
