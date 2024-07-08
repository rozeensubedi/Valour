import styled from "styled-components"
import CounterImg from "../../../common/assets/images/healthcare/counter/counter-img.webp"

const CounterItemStyleWrapper = styled.div`
  .site-section.site-counter-section {
    padding-bottom: 5rem;
  }
  .counter-wrapper {
    position: relative;
    background-color: var(--site-primary-color);
    padding: 8rem 2rem;
    border-radius: 3rem;
    color: var(--site-alt-text-color);
  }
  .counter-wrapper:before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-image: url(${CounterImg});
    z-index: 0;
    background-size: auto;
    background-position: top center;
  }
  .counter-wrapper .column-3 {
    border-right: 0.2rem solid var(--site-bg-color);
    text-align: center;
  }
  .counter-wrapper .column-3:last-child {
    border-right: none;
  }
  .box-number {
    font-size: 6.4rem;
    color: #04ce78;
    font-weight: 600;
    margin-bottom: 0;
    margin-top: -0.2rem;
    line-height: 1.125;
  }
  .plus {
    color: var(--site-alt-text-color);
    font-weight: 400;
  }
  .box-text {
    margin-bottom: -0.5rem;
    line-height: 1.75;
  }
  @media only screen and (max-width: 991px) {
    .counter-wrapper .column-3 {
      padding: 2rem;
    }
    .counter-wrapper .column-3:nth-child(even) {
      border-right: none;
    }
    .counter-wrapper .column-3:nth-child(1),
    .counter-wrapper .column-3:nth-child(2) {
      border-bottom: 0.2rem solid var(--site-bg-color);
    }
    .counter-wrapper {
      padding: 4rem 0;
    }
    .site-counter-section .column-row {
      margin: 0 5rem;
    }
  }
  @media only screen and (max-width: 767px) {
    .counter-wrapper .column-3 {
      padding: 2rem;
      border-right: none;
      border-bottom: 0.2rem solid var(--site-bg-color);
    }
    .counter-wrapper .column-3:last-child {
      border-bottom: none;
    }
    .counter-wrapper {
      padding: 2rem 0;
    }
    .site-counter-section .column-row {
      margin: 0 3rem;
    }
  }
`
export default CounterItemStyleWrapper
