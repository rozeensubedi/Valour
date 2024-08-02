import styled from "styled-components"

const SaleCountdownStyle = styled.section`
  background: #0a0a11;
  color: #fff;
  .countdown-wrapper {
  position: relative;
    background: #14141b;
    padding: 5rem 3rem;
    border-radius: 2.5rem;
    border: 1px solid #262933;
    text-align: center;
    z-index: 1;
    overflow: hidden;
  }
    .countdown-wrapper:before{
    left: 0;
    right: 0;
    z-index: -1;
    content: "";
    width: 434px;
    height: 208px;
    bottom: -180px;
    position: absolute;
    filter: blur(100px);
    border-radius: 434px;
    background: linear-gradient(180deg, #05f 0% 61%);
    margin-left: auto;
    margin-right: auto;
}
    .icon-wrapper {
  height: 2.3rem;
  width: 2.3rem;
background: var(--site-primary-color);
  display: flex;
  justify-content: center;
  align-items: center;
  border-radius: 9rem;
}
    }
  .site-title {
    font-weight: 700;
  }
  .timer-day {
    display: flex;
    align-items: center;
    gap: 3rem;
  }
    .column{
    align-self: center;
    }
    h3{
font-weight: 700;
    }

  span {
    display: inline;
  }
  p {
    font-size: var(--site-font-size-normal);
    color: #888e9e;
    line-height: 1.7;
  }
    .token-sale-content{
    padding: 0 0 0 4rem; 
    }
  .countdown-timer {
    display: flex;
    justify-content: center;
    align-items: center;
  }
  .total-and-targeted {
    display: flex;
    justify-content: space-between;
  }
  .total-and-targeted p {
    margin: 0;
    margin-bottom: 1rem !important;
  }
  .number {
    font-size: var(--site-font-size-big);
    display: inline;
    font-weight: 700;
    color: var(--site-primary-color);
  }
  .time {
    font-size: var(--site-font-size-medium);
    font-weight: 500;
    color: #888e9e;
  }
  .divider {
    font-size: var(--site-font-size-medium);
    font-weight: 800;
    display: inline;
  }
  .progress-bar {
    height: 2rem;
    width: 100%;
    background: #000;
    border-radius: 2.5rem;
    border: 1px dashed #262933;
    position: relative;
  }
  .active-progress-bar {
    position: absolute;
    top: 0;
    left: 0;
    border-radius: 2.5rem;
    height: 2rem;
    background: var(--site-primary-color);
    width: 25.55%;
  }
  .countdown-wrapper .button {
    padding: 1.4rem 4rem;
    border-radius: 0.5rem;
    font-weight: 600;
    transition: all ease 0.5s;
    position: relative;
    z-index: 1;
    font-size: var(--site-font-size-small)
    border-color: #262933 !important;
    background: transparent;
  }
  .countdown-wrapper .button:before {
    z-index: -1;
    position: absolute;
    content: "";
    border-radius: 5px;
    background: var(--site-secondary-color);
    transform: scaleX(0);
    height: 100%;
    width: 100%;
    top: 0;
    left: 0;
    transition: all 0.5s ease-in-out;
  }
  .countdown-wrapper .button:hover {
    background: none;
  }
  .countdown-wrapper .button:hover:before {
    transform: scaleX(1);
  }
    .token-feature-list{
   margin: 0 !important;
   padding: 0; 
    }
    .token-feature-list li{
    padding: 1rem 0;
    font-size: var(--site-font-size-normal);
    font-weight: 600;
    display: flex;
    align-items: center;
    gap: 0.8rem;
    }
    .input-button-wrapper{
    border-radius: 1rem;
    background: #fff;
    position: relative;
    }
  
    .input-button-wrapper input[type="email"]{
    height: 5.6rem;
    border-radius: 0.5rem;
    padding-left: 2rem !important;
    padding-right: 2rem !important;
    line-height: 1.5;
   transition: border-color .15s ease-in-out, box-shadow .15s ease-in-out;
    border: none !important;
    outline: none;
    font-size: var(--site-font-size-small);
    font-weight: 400;
    }
    .input-button-wrapper .button{
    background-color: var(--site-primary-color);
    color: #fff;
    position: absolute;
    font-weight: 500;
    top: 0;
    right: 0;
    bottom: 0;
    margin: 0.2rem;
    }

    @media only screen and (max-width: 1100px) {
  .token-sale-content {
    padding: 0;
  }
    
}
  @media only screen and (max-width: 500px){
   .number{
    font-size: 2.5rem;
    }
    
    .time{
    font-size: 2rem;
    }
  }
`
export default SaleCountdownStyle
