import styled from "styled-components"

const EventStyle = styled.section`
  .event-section-content {
    position: relative;
    background-color: #0b1935;
    border-radius: 2rem;
    border: 0.1rem solid rgba(200, 200, 200, 0.3);
    overflow: hidden;
    z-index: 1;
  }
  .event-section-content:before {
    content: "";
    position: absolute;
    left: 0;
    right: 0;
    width: 45rem;
    height: 16rem;
    bottom: -10rem;
    filter: blur(100px);
    border-radius: 43rem;
    background: linear-gradient(180deg, #05f 0% 61%);
    margin-left: auto;
    margin-right: auto;
    z-index: -1;
  }
  .event-section-content img {
    height: 25rem;
    width: 100%;
    object-fit: cover;
    border-bottom: 0.1rem solid rgba(200, 200, 200, 0.3);
  }
  .event-content-detail {
    padding: 3rem;
  }
  .event-time-date span,
  .event-location {
    display: flex;
    gap: 1rem;
    align-items: center;
    font-weight: 500;
    color: #c1c7de;
  }
  .event-time-date {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  .event-content-button .site-button {
    display: flex;
    align-items: center;
    gap: 1rem;
    justify-content: center;
    width: 100%;
    text-align: center;
  }
  @media only screen and (min-width: 992px) and (max-width: 1100px) {
    .event-content-button .site-button {
      padding-left: 2rem;
      padding-right: 2rem;
    }
  }
`

export default EventStyle
