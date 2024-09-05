import styled from "styled-components"

const SaleCountdownStyle = styled.section`
  .countdown-left-content {
    position: relative;
    background-color: #0b1935;
    padding: 8rem 5rem;
    border-radius: 2rem;
    border: 0.1rem solid #262933;
    text-align: center;
    overflow: hidden;
    z-index: 1;
  }
  .countdown-left-content:before {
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
  .countdown-left-content h3 {
    font-size: 2.4rem;
    font-weight: 600;
  }
  .countdown-left-content .countdown-timer {
    display: flex;
    gap: 2rem;
    align-items: center;
    justify-content: center;
  }
  .divider {
    display: inline-block;
    font-size: var(--site-font-size-medium);
    font-weight: 800;
    color: #888e9e;
  }
  .total-and-targeted {
    display: flex;
    justify-content: space-between;
    margin-bottom: 1rem;
    font-weight: 600;
  }
  .token-countdown-section .wrapper > .column-row > .column-6:last-child {
    align-self: center;
    padding-left: 3rem;
  }
  .progress-bar {
    height: 2rem;
    width: 100%;
    background: #000;
    border-radius: 2rem;
    border: 1px dashed #262933;
    position: relative;
  }
  .active-progress-bar {
    position: absolute;
    top: 0;
    left: 0;
    border-radius: 2rem;
    height: 2rem;
    background: var(--site-secondary-color);
    width: 35%;
    border-top-right-radius: 0;
    border-bottom-right-radius: 0;
  }
  .countdown-left-content .site-button {
    border: 0.1rem solid var(--site-text-color) !important;
    background: transparent;
    position: relative;
    overflow: hidden;
  }
  .countdown-left-content .site-button:before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    background: var(--site-primary-color);
    transform: scaleX(0);
    height: 100%;
    width: 100%;
    transition: all 0.5s ease-in-out;
    z-index: -1;
  }
  .countdown-left-content .site-button:hover:before {
    transform: scaleX(1);
  }
  .countdown-left-content .site-button:hover {
    border-color: var(--site-primary-color) !important;
    background: none;
  }
  .token-feature-list {
    display: grid;
    row-gap: 1.5rem;
    grid-template-columns: auto auto;
    margin-bottom: 4rem;
  }
  .token-feature-list li {
    font-size: 1.8rem;
    font-weight: 600;
    display: flex;
    align-items: center;
    gap: 0.8rem;
  }
  .tick-icons svg {
    background: var(--site-primary-color);
    display: block;
    width: 2rem;
    height: 2rem;
    padding: 0.5rem;
    border-radius: 50%;
  }
  .input-button-wrapper {
    border-radius: 1rem;
    background-color: #fff;
    position: relative;
  }
  .input-button-wrapper input[type="email"] {
    color: var(--site-alt-text-color);
    height: 5.6rem;
    background: #fff;
    border-radius: 0.5rem;
    padding-left: 2rem;
    padding-right: 2rem;
    line-height: 1.5;
    transition: border-color 0.15s ease-in-out, box-shadow 0.15s ease-in-out;
    border: none;
    outline: none;
    font-size: var(--site-font-size-noraml);
    font-weight: 400;
  }
  .input-button-wrapper .button {
    position: absolute;
    font-weight: 500;
    top: 0;
    right: 0;
    bottom: 0;
    margin: 0.2rem;
  }
  @media only screen and (min-width: 992px) and (max-width: 1200px) {
    .countdown-left-content {
      padding: 6rem 3rem;
    }

  }
  @media only screen and (max-width: 700px) {
      text-align: center;
    .countdown-left-content {
      padding: 4rem 3rem;
    }
    .countdown-timer {
      flex-direction: column;
    }

     .token-feature-list {
      grid-template-columns: 1fr;
     }
  }
  @media only screen and (min-width: 1201px) {
    .token-countdown-section .wrapper > .column-row > .column-6:last-child {
      padding-left: 10rem;
    }
  }
`
export default SaleCountdownStyle
