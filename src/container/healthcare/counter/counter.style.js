import styled from "styled-components"
import CounterImg from "../../../common/assets/images/healthcare/counter/counter-img.png"

const CounterItemStyleWrapper = styled.div`
  .counter-wrapper {
    position: relative;
    background-color: var(--site-primary-color);
    padding: 6rem;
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
  .counter-lists {
    position: relative;
    display: flex;
    justify-content: space-between;
    gap: 5rem;
    z-index: 10;
  }
  .divider {
    width: 0.1rem;
    height: 8rem;
    background-color: var(--site-bg-color);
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
`
export default CounterItemStyleWrapper
