import styled from "styled-components"

const EventStyle = styled.section`
  .event-content {
    padding: 2.5rem 3rem;
  }
  .event-item {
    background: linear-gradient(
      335deg,
      var(--site-primary-color) 0%,
      var(--site-secondary-color) 66.48%,
      #0c1449 100%
    );
    border-radius: 2rem;
    border: 1px solid #6780d2;
    color: #fff;
  }
    h3{
    text-align: center;
    }
  .event-item img {
    border-radius: 2rem 2rem 0 0;
  }
  .event-location {
    font-weight: 500;
    color: #c1c7de;
  }
  .event-time span {
    padding-left: 0.8rem;
    font-weight: 400;
    line-height: 2.8rem;
    color: #c1c7de;
  }
  .event-time,
  .event-location {
    display: flex;
    align-items: center;
  }
    .event-time-wrapper {
        display: flex;
    flex-direction: column;
    align-items: end;
    }
  .event-location span {
    padding-left: 1.2rem;
  }
  .event-title {
    font-size: var(--site-font-size-small);
    line-height: 3.4rem;
    letter-spacing: -0.03px;
    padding: 1.5rem 0;
    font-weight: 700;
  }
  .event-title a {
    color: #fff;
  }
  .button {
    margin: auto;
    color: #0a0718;
  }
  .find-out-more {
    width: 100%;
    height: 50px;
    padding: 0;
    border: 1px solid #7bd6ff;
    font-weight: 700;
    display: flex;
    align-items: center;
    justify-content: center;
    letter-spacing: 1px;
    border-radius: 50px;
    -webkit-border-radius: 50px;
    -moz-border-radius: 50px;
    -ms-border-radius: 50px;
    -o-border-radius: 50px;
    overflow: hidden;
  }
  .find-out-more:hover {
    transform: translateY(-2px);
  }
  .find-out-more > span {
    position: relative;
    padding: 2.5rem 0 2.5rem;
    -webkit-transition: -webkit-transform 0.4s cubic-bezier(0.15, 0.85, 0.31, 1);
    transition: -webkit-transform 0.4s cubic-bezier(0.15, 0.85, 0.31, 1);
    transition: transform 0.4s cubic-bezier(0.15, 0.85, 0.31, 1);
    transition: transform 0.4s cubic-bezier(0.15, 0.85, 0.31, 1),
      -webkit-transform 0.4s cubic-bezier(0.15, 0.85, 0.31, 1);
    color: #fff;
    line-height: 1;
    font-weight: 700;
  }
    .find-out-more:hover.find-out-more > span{
    -webkit-transform: translateY(-81%);
    transform: translateY(-81%);
    width: 50%;
}
    }
  .find-out-more > span:before{
  top: 120%;
  left: 50%;
  width: 100%;
  display: block;
  position: absolute;
  content : "Find out More";
  transform: translateX(-50%);
  }
  .find-out-more svg {
    margin-left: 2rem;
  }
`

export default EventStyle
