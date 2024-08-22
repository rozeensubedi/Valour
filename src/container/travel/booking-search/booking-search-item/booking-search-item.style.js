import styled from "styled-components"

const BookingSearchItemStyle = styled.div`
  .booking-icons {
    position: absolute;
    top: 2.5rem;
    right: 2rem;
    width: 4.6rem;
    height: 4.6rem;
    border-radius: 100%;
    background-color: #f2f2f2;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  select,
  input,
  input[type="date"] {
    border: none;
    outline: none;
    padding: 0.5rem 0;
  }
  input[type="date"] {
    width: 55%;
    background-color: var(--site-secondary-bg-color);
  }
  @media only screen and (max-width: 1100px) {
    .booking-icons {
      display: none;
    }
  }
  @media only screen and (max-width: 900px) {
    select,
    input,
    input[type="date"] {
      font-size: 1.4rem !important;
    }
    input[type="date"] {
      width: 100%;
    }
  }

  @media only screen and (max-width: 767px) {
    .booking-icons {
      display: flex;
    }
    input[type="date"] {
      width: 55%;
    }
  }
`

export default BookingSearchItemStyle
