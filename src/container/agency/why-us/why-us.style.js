import styled from "styled-components"
import Pattern from "../../../common/assets/images/agency/pattern/pattern-1.png"

export const WhyUsStyledWrapper = styled.div`
  #why-choose-us {
    display: flex;
    padding: 20px 40px;
    gap: 40px;
    align-items: center;
    justify-content: space-between;
  }
  ul {
    margin: 0;
    padding: 0;
  }
  #why-choose-us > div {
    width: 50%;
  }
  #why-choose-us h2 {
    margin-bottom: 50px;
  }
  #why-choose-us .semi-title {
    position: relative;
    display: inline-block;
    margin-top: 0px;
    margin-bottom: 10px;
    text-transform: uppercase;
    letter-spacing: 3.3px;
    padding-left: 25px;
    font-size: 14px;
    font-weight: 600;
    line-height: 30px;
    font-family: "Roboto", sans-serif;
    color: #ff6809;
  }
  #why-choose-us .semi-title::before {
    position: absolute;
    left: 0;
    top: -1.7px;
    content: ":::";
    color: #ff6809;
  }
  #why-choose-us h2 {
    position: relative;
    font-size: 48px;
    color: #000;
    font-family: "Poppins", sans-serif;
    font-weight: 700;
    line-height: 54px;
    letter-spacing: 0.3px;
  }
  #why-choose-us .accordian-list {
    position: relative !important;
  }
  #why-choose-us .accordian-list:active,
  #why-choose-us .accordian-list:focus {
    outline: none !important;
  }
  #why-choose-us .accordian-item {
    position: relative !important;
    background-color: #f7f7f7 !important;
    margin-bottom: 20px !important;
    overflow: hidden !important;
  }
  #why-choose-us .accordian-item::before {
    content: "" !important;
    position: absolute !important;
    top: 0 !important;
    left: 0 !important;
    width: 4px !important;
    height: 100% !important;
  }
  #why-choose-us .accordian-title {
    background-color: #f7f7f7 !important;
    max-height: 73px !important;
  }
  #why-choose-us .accordian-title > div {
    background-color: #f7f7f7 !important;
    color: #ff6809 !important;
    position: relative !important;
    font-size: 18px !important;
    font-weight: 600 !important;
    cursor: pointer !important;
    padding: 20px !important;
    border: none !important;
    overflow: hidden !important;
    transition: all 300ms ease !important;
    display: flex !important;
    justify-content: space-between !important;
    align-items: center !important;
  }
  #why-choose-us .accordian-title::before {
    content: "";
    position: absolute !important;
    top: 0 !important;
    left: 0 !important;
    width: 4px !important;
    height: 100% !important;
    background: -webkit-gradient(
      linear,
      left top,
      left bottom,
      from(#111),
      to(#ff6809)
    ) !important;
    background: linear-gradient(#111, #ff6809) !important;
  }
  #why-choose-us .accordian-content {
    display: flex !important;
    position: relative !important;
    padding: 0 38px 27px 22px !important;
    font-size: 16px !important;
    line-height: 30px !important;
    color: #808287 !important;
    margin-bottom: 0 !important;
    letter-spacing: -0.1px !important;
  }
  #why-choose-us .accordian-title-icon-wrapper {
    height: 40px !important;
    width: 40px !important;
    display: flex !important;
    justify-content: center !important;
    align-items: center !important;
    background-color: #fff !important;
    color: #333 !important;
  }
  #why-choose-us .accordian-title-icon-expanded {
    transform: rotate(180deg);
    background-color: #ff6809 !important;
  }

  .why-choose-us .accordian-title-icon-wrapper > svg:hover {
    fill: white !important;
  }
  .why-choose-us-image-area {
    position: relative !important;
  }
  .why-choose-us-image-area span {
    position: absolute;
    top: 50%;
    left: -150px;
    transform: rotate(-90deg);
    font-size: 16px;
    letter-spacing: 0.15em;
    text-align: center;
    color: #000;
    line-height: 25px;
    padding: 15px 40px;
    background-color: #fff;
    text-transform: uppercase;
    width: 295px;
    z-index: 4;
  }

  .why-choose-us-image-area figure::before {
    position: absolute;
    left: -35px;
    top: 25px;
    bottom: 25px;
    width: 36px;
    background-image: url(${Pattern});
    content: "";
    z-index: 1;
  }
  figure {
    width: 135%;
  }

  figure img {
    width: 100%;
    display: inline-block;
    max-width: 100%;
    height: auto;
    z-indexx: 2;
  }
  @media(max-width: 992px){
    #why-choose-us{
        flex-wrap: wrap;
    }
    #why-choose-us > div, #why-choose-us figure{
        width: 100%
    }
   
  }
`
