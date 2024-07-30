import styled from "styled-components"

const DiscountAreaStyle = styled.section`
  background-color: #e6e9e4;
  padding: 11rem 0;
  position: relative;
  .section-one {
    text-align: left;
  }
  .section-two-wrapper {
    display: flex;
    justify-content: flex-end;
    width: 100%;
  }
  .section-two {
    text-align: right;
    margin-top: -80px;
    max-width: 450px;
  }
  .section-one  h3 {
    font-weight: 900 !important;
  }
  .section-one > p {
  color: #363539;
  font-weight: 400;
  font-size: var(--site-font-size-small)
  }
  .start-booking {
    color: #fff;
    font-size: var(--site-font-size-small);
    font-weight: 800;
    padding: 1.3rem 4.2rem;
    border-radius: 5rem;
    position: relative;
    display: inline-block;
    background: linear-gradient(
      90deg,
      rgb(67, 0, 231) 0%,
      rgb(125, 0, 252) 100%
    );
    transition: 500ms all ease;
    // animation: spin 0.5s infinite;
  }
  a.start-booking:before {
    left: 0;
    top: 0;
    bottom: auto;
    z-index: -1;
    width: 100%;
    height: 0%;
    content: "";
    border-radius: 50px;
    position: absolute;
    background-color: #000;
    -webkit-transition: all 500ms ease;
    transition: all 500ms ease;
  }
  a.start-booking:hover:before {
    height: 100% !important;
    bottom: 0 !important;
  }
  .section-two h3 {
    line-height: 1;
    color: #181818;
    font-size: 19.9rem;
    font-weight: 900;
    text-transform: uppercase !important;
  }
  .section-two sup {
    top: -75px;
    left: 5px;
    color: #181818;
    font-size: 4.5rem;
    font-weight: 900;
  }
  .section-two sub {
    left: -2.5rem;
    bottom: 3.5rem;
    color: #181818;
    font-weight: 900;
    font-size: 4.2rem;
  }
  ul li {
    font-size: var(--site-font-size-small);
    font-weight: 700;
    position: relative;
    display: flex;
    align-items: center;
    justify-content: flex-start;
    gap: 1rem;
  }
  li > span {
    margin-right: 1rem;
  }
  .spin-animation {
    animation: spin 0.5s infinite;
  }
    
  @media only screen and (max-width: 767px) {
  .section-two-wrapper{
  justify-content: flex-start;
  margin-top: 5rem;
  }
}
  
`
export default DiscountAreaStyle
