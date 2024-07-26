import styled from "styled-components"

const CheckItemStyle = styled.div`
  width: 20%;
  display: flex;
  gap: 1rem;
  align-items: center;
  justify-content: space-between;
  padding: 1.3rem 2rem;
  border: 0.1rem solid var(--site-primary-color);
  //
  label,
  input,
  select:not(:hover) {
    width: 50% !important;
    border: none;
    padding: 0;
    background: transparent;
    color: var(--site-alt-text-color);
  }
`

export default CheckItemStyle
