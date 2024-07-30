import styled from "styled-components"
import FamilyOnBeachImage from "../../../common/assets/images/travel/subscribe-area/family-on-beach.jpg"

const SubscribeAreaStyle = styled.section`
  padding: 6rem 0;
  background-color: #fff;
  .discover-special-deals,
  .newsletter-area {
    border-color: #e1e1e1;
    position: relative;
  }
  .discover-special-deals {
    margin: 20px;
    background-image: url(${FamilyOnBeachImage});
    background-size: cover;
    background-position: center center;
    padding: 5rem 7rem 3rem 1rem;
    border-radius: 10px;
    border-radius: 10px 10px 10px 10px;
    -moz-border-radius: 10px 10px 10px 10px;
    -webkit-border-radius: 10px 10px 10px 10px;
    overflow: hidden;
    transition: border-color 300ms, border-width 100ms;
    -moz-transition: border-color 300ms, border-width 100ms;
    -o-transition: border-color 300ms, border-width 100ms;
    -webkit-transition: border-color 300ms, border-width 100ms;
    text-align: left;
    z-index: 1;
  }
  .discover-special-deals > *:not(:first-child) {
    position: relative;
    z-index: 5;
  }
  .discover-special-deals > h3,
  .newsletter-area > h3 {
    padding-left: 2rem;
    padding-right: 2rem;
    font-size: 3.8rem;
    font-weight: 400;
    letter-spacing: 0rem;
    text-transform: none;
    color: #fff;
    display: inline-block;
  }
  .discover-special-deals p,
  .newsletter-area p {
    font-size: 1.8rem;
    font-weight: 400;
    padding-left: 2rem;
    padding-right: 2rem;

    text-transform: none;
    color: #fff;
  }
  .discover-special-deals > a {
    padding-bottom: 0;
    border-color: #e1e1e1;
    margin-left: 2rem;
    margin-right: 2rem;
    text-align: left;
    font-style: normal;
    font-weight: 700;
    letter-spacing: 0px;
    color: #fff;
    padding: 1.3rem 3.3rem;
    border-radius: 10px;
    -moz-border-radius: 10px;
    -webkit-border-radius: 10px;
    background: #5c98f2;
    display: inline-block;
  }
  .image-bg-overlay {
    position: absolute;
    top: 0;
    right: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.4);
    z-index: 1;
  }
  //

  .newsletter-area,
  .discover-special-deals {
    margin: 20px;
    padding: 5rem 7rem 3rem 1rem;
    border-radius: 10px;
    height: 345.54px;
    border-radius: 10px 10px 10px 10px;
    -moz-border-radius: 10px 10px 10px 10px;
    -webkit-border-radius: 10px 10px 10px 10px;
    overflow: hidden;
    transition: border-color 300ms, border-width 100ms;
    -moz-transition: border-color 300ms, border-width 100ms;
    -o-transition: border-color 300ms, border-width 100ms;
    -webkit-transition: border-color 300ms, border-width 100ms;
    text-align: left;
    z-index: 1;
  }
  .newsletter-area {
    background-color: #f4f4f4;
  }
  .newsletter-area h3 {
    color: #333;
  }
  .newsletter-area p {
    color: #857575;
    padding-bottom: 0;
    // margin-bottom: 0;
    padding-top: 0;
    margin-top: 0;
  }
  .subscribe-area {
    margin: 0px 2rem !important;
    align-items: center;
    background-color: #fff;
    border-radius: 2rem;
  }
  input {
    border: 0px none !important;
    outline: none;
    font-size: var(--site-font-size-normal) !important;
  }
  input[type="submit"] {
    border-radius: 2rem;
  }
@media only screen and (max-width: 1200px) {
    .newsletter-area, .discover-special-deals {
    height: 400px;
    padding: 5rem 2rem;
    }
  }

`
export default SubscribeAreaStyle
