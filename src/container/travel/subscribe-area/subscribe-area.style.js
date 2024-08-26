import styled from "styled-components"
import SubscribeImg from "../../../common/assets/images/travel/subscribe-area/subscribe-image.webp"

const SubscribeAreaStyle = styled.section`
  .site-section.site-subscribe-section {
    padding: 0;
    background-color: #e6e9e4;
  }
    .subscribe-left-content .site-title{
    color: var(--site-alt-text-color);
    }
  .subscribe-left-content {
    background-image: url(${SubscribeImg});
    background-size: cover;
    background-position: top center;
    position: relative;
    z-index: 1;
  }
  .subscribe-left-content:before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.5);
    z-index: -1;
  }
  .subscribe-content {
    padding-top: 14rem;
    padding-bottom: 14rem;
    min-height: 48rem;
  }
  .subscribe-content.subscribe-left-content {
    color: var(--site-alt-text-color);
    padding-left: 30rem;
  }
  .subscribe-content.subscribe-right-content {
    padding-right: 30rem;
    padding-left: 8rem;
  }
  .subscribe-form {
    display: flex;
    align-items: end;
    gap: 2rem;
  }
  .subscribe-form input[type="email"] {
    outline: none;
    background: transparent;
    border-radius: 0;
    font-size: 1.8rem !important;
    padding: 1.2rem 0 !important;
    margin: 0 !important;
    border-bottom: 0.1rem solid #c3c3c3 !important;
  }
  input[type="submit"] {
    border-radius: 0.4rem;
  }
  @media only screen and (max-width: 991px) {
    .subscribe-content {
      padding-top: 6rem;
      padding-bottom: 6rem;
      min-height: 100%;
    }
    .subscribe-content.subscribe-right-content,
    .subscribe-content.subscribe-left-content {
      padding-left: 4rem;
      padding-right: 5rem;
    }
  }
  @media only screen and (min-width: 992px) and (max-width:1500px){
    .subscribe-content.subscribe-right-content,
    .subscribe-content.subscribe-left-content {
      padding-left: 8rem;
      padding-right: 8rem;
    }
  }
`
export default SubscribeAreaStyle
