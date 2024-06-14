import styled from "styled-components"

const HostingServicesStyle = styled.div`
  .site-section {
    background-color: rgb(241, 245, 249);
    padding-top: 60px;
  }

  .site-card {
    background: #fff;
    border-radius: 0.5rem;
    box-shadow: 0 0.125rem 0.25rem rgba(0, 0, 0, 0.075);
    transition: all 0.5s;
    position: relative;
  }
  .service-section-heading {
    padding-bottom: 40px;
  }
  .site-cards {
    justify-content: space-between;
  }
  .site-card:hover {
    box-shadow: 0 0.5rem 1rem rgba(0, 0, 0, 0.15) !important;
  }
  .site-wrapper {
    padding: 40px 30px;
  }
  .site-card .card-title,
  .content-title {
    font-size: 25px;
    margin-top: 0;
    margin-bottom: 0.5rem;
    font-weight: 900;
    line-height: 1.2;
    color: #080f2c;
  }
  .site-card-content-wrapper {
    margin-top: 1.5rem;
    gap: 2px;
    justify-content: space-between;
    align-items: center;
  }
  .site-card-content-wrapper p {
    margin-bottom: 1rem;
    margint-top: 0rem;
  }
  .site-wrapper .footer-title {
    font-size: 16px;
    font-weight: 400 !important;
    // margin-bottom: 0 !important;
    line-height: 1.2;
    color: #080f2c;
    text-align: center;
  }
  .site-wrapper .footer-title > span {
    color: rgba(16, 98, 254);
    font-weight: 700;
    font-size: 16px;
    line-height: 1.2;
  }
  .site-card::after {
    position: absolute;
    content: "";
    width: 4px;
    height: 0;
    background-color: #1062fe;
    top: 0;
    right: 0;
    -webkit-transition: 0.5s;
    transition: 0.5s;
  }
  .site-card:hover::after {
    height: 100%;
  }
  .site-card-button {
    background: #1062fe;
    padding: 13px 25px;
    position: relative;
    border-radius: 5px;
    color: white;
    font-weight: 600;
    font-size: 15px;
    border-color: #0c4abf;
    display: flex;
    max-width: 140px;
    align-items: center;
    position: relative;
  }
  .site-card-button:hover.site-card-button svg {
    transform: translateX(250%);
    z-index: 1;
  }
  .site-card-button:hover.site-card-button span {
    transform: translateX(0px);
    z-index: 1;
  }
  .site-card-button span {
    transform: translateX(10px);
    transition: all 0.3s ease-in-out;
  }
  .site-card-button svg {
    position: absolute;
    transform: translateY(0%);
    z-index: -1;

    transition: all 0.3s ease-in-out;
  }
  img {
    border-radius: 100%;
  }
`

export default HostingServicesStyle
