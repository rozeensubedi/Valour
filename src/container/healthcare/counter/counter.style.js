import styled from "styled-components"

const CounterItemStyleWrapper = styled.div`
  .counter-wrapper{
  background-color: var(--site-primary-color);
  padding: 60px;
  border-radius: 30px;
  color: #fff;
  }
  .counter-lists{
  display: flex;
  justify-content: space-between;
  gap: 50px;

  }
  .divider{
  width: 1px;
    height: 79px;
    background-color: #fff;
  }
    .box-number{
    font-size: 64px;
    color: #04CE78;
    font-weight: 600;
    margin-bottom: 0px;
    margin-top: -0.2em;
    line-height: 1.125;
    }
    .plus{
    color: #fff;
    font-weight: 400;
    }
    .box-text{
    margin-bottom: -0.5em;
    line-height: 1.75;
    }
`
export default CounterItemStyleWrapper