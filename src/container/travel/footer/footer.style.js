import styled from "styled-components"

const FooterStyle = styled.footer`
  --site-heading-color: var(--site-alt-text-color);

  .site-section.site-footer-section {
    background-color: var(--site-tertiary-bg-color);
    color: var(--site-alt-text-color);
    padding: 8rem 0 6rem;
  }

  .site-section.site-footer-section a,
  .site-section.site-footer-section p {
    color: var(--site-alt-text-color);
  }
  .site-section.site-footer-section p {
    margin: 0;
  }

  .footer-bottom-content {
    display: flex;
    gap: 4rem;
    align-items: baseline;
    justify-content: space-between;
    padding-top: 5rem;
    border-top: 0.1rem solid var(--site-bg-color);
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
  .footer-bottom-details .column-row .column-8 {
    align-self: center;
  }
  .footer-branding .brand-logo img {
    max-height: 7rem;
    max-width: 32rem;
    height: inherit;
    width: inherit;
  }
  .footer-bottom-area {
    display: flex;
    align-items: center;
    gap: 1.5rem;
    flex-wrap: wrap;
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
    font-size: 2.5rem;
    text-transform: uppercase;
  }
  .list-item {
    padding: 0.5rem 0;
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
  .acrd-list-item a {
    width: 100%;
    color: var(--site-alt-text-color);
  }
  .acrd-list-item {
    padding: 0.6rem 0 0 3rem;
  }
  .accordian-item {
    background-color: var(--site-tertiary-bg-color);
    color: var(--site-alt-text-color);
    border: none;
    boarder-radius: none;
  }
  .MuiAccordionDetails-root {
    background-color: #161616;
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
    height: 4rem;
    width: 4rem;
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

  @media only screen and (max-width: 991px) {
    .footer-bottom-area {
      justify-content: center;
    }
    .footer-bottom-details .footer-branding{
      text-align: center;
    }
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
    .footer-list-second {
      text-align: center;
    }
    .social-links-wrapper {
      justify-content: center;
    }
  }
  @media only screen and (max-width: 400px) {
    .footer-branding .brand-logo img {
      height: 100%;
      width: 100%;
    }
  }
`

export default FooterStyle
