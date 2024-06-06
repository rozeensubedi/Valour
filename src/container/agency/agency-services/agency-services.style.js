import styled from "styled-components"

export const AgencyServiceStyleWrapper = styled.div`
  padding: 100px 0px;
  background-color: #f6f6f6;
  a {
    text-decoration: none;
  }
  .agency-services-wrapper {
    width: 95%;
    margin: auto;
  }
  .content-wrapper {
    position: relative;
  }
  .column-row {
    align-items: center;
  }
  .agency-service-widget-container {
    background-color: transparent;
    background-image: linear-gradient(180deg, #d5d5d540 0%, #d5d5d540 100%);
    background-size: 0%;
  }
  .agency-service-widget-container::before {
    content: "";
    width: 10em;
    height: 10em;
    position: absolute;
    transform: translate(-50%, -50%);
    background: inherit;
    border-radius: 50%;
    z-index: 0;
    top: 50%;
    right: 66%;
    background-size: 100%;
  }
  .semi-title,
  .agency-services-title {
    box-sizing: border-box;
    background: transparent;
    border: 0;
    font-size: 100%;
    vertical-align: baseline;
  }
  .semi-title {
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: #f8955b;
    font-weight: 600;
  }
  .agency-services-title {
    align-items: center;
    display: flex;
    flex-wrap: wrap;
    white-space: break-spaces;
    font-size: clamp(35px, 28px + 0.7692vw, 100px);
    color: #200233;
    font-weight: 600;
    line-height: 1.45;
  }
  .agency-services-content {
    z-index: 1;
    position: relative;
    color: #757575;
    font-weight: 400;
    line-height: 1.62em;
  }

  .content-wrapper {
    padding: 0px 100px;
  }
  .expandable-image {
    height: 550px;
    overflow: hidden;
    border-radius: 10px;
    margin-right: 20px;
    transition: 0.8s cubic-bezier(0.29, 0, 0.2, 1);
    background-position: center center;
    background-repeat: no-repeat;
    background-size: cover;
    position: relative;
  }
  .expandable-image::before {
    content: "";
    position: absolute;
    top: 0;
    right: 0;
    left: 0;
    bottom: 0;
    display: block;
    background-color: rgba(0, 0, 0, 0.55);
  }
  .expanded-image {
    -ms-flex: 0 0 40%;
    flex: 0 0 40%;
    max-width: 40%;
    transition: max-width 0.8s cubic-bezier(0.29, 0, 0.2, 1);
  }
  .expandable-image-content-wrapper {
    z-index: 2;
    color: #fff;
    padding: 30px 0px;
    background: transparent;
    vertical-align: baseline;
    transition: 0.5s cubic-bezier(0.7, 0, 0.3, 1);
    width: 24vw;
    opacity: 1;
    padding: 0 clamp(0.625rem, 0.1923rem + 1.9231vw, 2.5rem);
    margin: 0 0 10px;
    position: absolute;
    bottom: -500px;
    left: 0;
  }
  .expanded-image-content {
    bottom: 20px;
    left: 43px;
  }

  .expandable-image-content-wrapper {
    opacity: 1;
    padding: 0 clamp(0.625rem, 0.1923rem + 1.9231vw, 2.5rem);
    margin: 0 0 10px;
    background: transparent;
    border: none;
  }

  .expandable-image-sidebar {
    background-color: #f6f6f6;
    z-index: 2;
    position: absolute;
    padding: 20px 50px;
    border-bottom-right-radius: 15px;
    transform: rotate(-90deg) !important;
    bottom: 100px;
    left: -130px;
    width: 300px;
  }
  .expandable-image-content-social-links .social-links,
  .expandable-image-content-social-links {
    display: flex;
    flex-direction: column;
  }
  .expandable-image-content-social-links .social-links{
    gap: 20px;
    margin-bottom: 20px;
    position: absolute;
    bottom:-70px;
    opacity: 0;
  }
.social-links-selected{
  bottom: 0;
  opacity: 1;
}

  .social-links span{
    background-color: #ff6809 !important;
    padding: 15px;
    border-radius: 50%;
    display: flex;
    justify-content: center;
    align-items: center;
    cursor:pointer;
  }
  .expandable-image-content-social-links {
    align-items: center;
    bottom: 0;
    width: 50px;
    position: relative;
    height: 200px;
    transition: all 1s ease;
  }
  .expandable-image-social-link-btn{
    position: absolute;
    bottom: 0;
  }
  .social-links-active{
    bottom: 70px !important;
    opacity: 1 !important;
  }
  
`
