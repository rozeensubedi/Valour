import styled from "styled-components"

const FooterStyle = styled.footer`
  .site-section.site-footer-section {
<<<<<<< HEAD
    background-color: var(--site-tertiary-bg-color);
=======
    background-color: var(--site-secondary-bg-color);
>>>>>>> 417fe75fb036dbcf2bd38cf0ff48b54d93246331
    color: var(--site-alt-text-color);
    padding: 8rem 0 6rem;
  }
   
  .site-section.site-footer-section a , .site-section.site-footer-section p{
    color: #000;
  }
.site-section.site-footer-section p{
    margin: 0;

}

  .footer-bottom-content {
    display: flex;
    gap: 4rem;
    align-items: baseline;
    justify-content: space-between;
    padding-top: 5rem;
    border-top: 0.1rem solid #fff;
  }
  .footer-bottom-details {
    display: flex;
    gap: 5rem;
    align-items: baseline;
    width: 100%;
  }
  .footer-bottom-details > img {
    width: 20%;
  }
  .footer-bottom-details > .column-row {
    width: 100%;
  }
  .footer-bottom-area {
    display: flex;
    align-items: center;
    gap: 1.5rem;
    font-size: 1.4rem;
    justify-content: flex-end;
  }

  .footer-bottom-area p,
  .footer-list-second p {
    font-size: 1.4rem;
  }
  .footer-bottom-area a {
    text-decoration: underline;
  }
  .footer-list {
    margin-bottom: 2rem;
  }
  .site-title {
    margin-bottom: 2rem;
    text-transform: uppercase;
  }
  .list-item {
    padding: 1rem 0;
    font-size: 1.4rem;
  }
  .footer-list-second {
    text-align: start;
  }
  .footer-list-second p a {
    text-decoration: underline;
  }
  .acrd-container {
    display: none;
  }
  .acrd {
    background-color: #161616;
    color: #fff;
  }
  .acrd-list-item a {
    width: 100%;
    color: #fff;
  }
  .acrd-list-item {
    padding: 10px 0px 10px 0px;
  }
  .accordian-item {
    background-color: #161616;
    color: #fff;
    border: none;
    boarder-radius: none;
  }

  .accordian-title > div {
    align-items: center;
    justify-content: space-between;
  }
  .social-links-wrapper {
    display: flex;
    align-items: center;
    gap: 4rem;
  }
  .social-links-wrapper > a {
    height: 50px;
    width: 50px;
    background-color: #eaeaea;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .social-links-wrapper > a > svg {
    fill: #000 !important;
    height: 2rem;
    width: 2rem;
  }

  @media (max-width: 1200px) {
    .detail-rowcolumn {
      display: none;
    }
    .column column-4 {
      padding: 0px;
      margin: 0px;
    }
    .acrd-container {
      display: block;
    }
      .footer-list-second{
       text-align: center;
        
      }
     .social-links-wrapper{
       justify-content: center;
     }
  }
`

export default FooterStyle
