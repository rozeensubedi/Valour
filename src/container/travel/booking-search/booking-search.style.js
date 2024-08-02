import styled from "styled-components"

const BookingSearchStyle = styled.div`
  .site-section.site-booking-search {
    padding: 0;
  }
  .booking-search-info {
    display: flex;
    align-items: center;
    background-color: var(--site-bg-color);
    padding-left: 3rem;
    overflow: hidden;
    border-radius: 6rem;
    box-shadow: 0px 3px 73px 0px rgba(0, 0, 0, 0.08);
  }
  .booking-search-items:not(:last-child) {
    width: 22.5%;
    padding: 2rem;
    position: relative;
    border-right: 0.2rem solid #f5f5f5;
  }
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
  }
  .booking-search-items button {
    padding: 4rem 5rem;
    border-radius: 0;
    line-height: 1.2;
  }
  @media only screen and (max-width: 1100px) {
    .booking-icons {
      display: none;
    }
  }
  @media only screen and (max-width: 900px) {
    .booking-search-items .site-title-medium {
      font-size: 2rem;
    }
    select,
    input,
    input[type="date"] {
      font-size: 1.4rem !important;
    }
    input[type="date"] {
      width: 100%;
    }
    .booking-search-items:not(:last-child) {
      padding: 1rem;
    }
    .booking-search-items button {
      padding: 3rem;
    }
  }
  @media only screen and (max-width: 767px) {
    .booking-search-items:not(:last-child) {
      width: 100%;
      padding: 0.5rem 2rem;
    }
    .booking-search-items:nth-child(3){
      display: none;
    } 
    .booking-search-items:last-child {
      width: 100%;
    }
    .booking-search-info {
      flex-wrap: wrap;
      border-radius: 0;
      padding: 0;
    }
    .booking-icons {
      display: flex;
    }
    input[type="date"] {
      width: 55%;
    }
    .booking-search-items button {
      padding: 1.5rem;
      width: 100%;
      margin-top: 1rem;
    }
  }
`

export default BookingSearchStyle
