import styled from "styled-components"

const FooterStyleWrapper = styled.section`
  padding-top: 50px;
  background-color: #0a1324;
  color: #fff;
  p {
    margin: 0 0 18px 0;
  }
  p,
  li {
    display: flex !important;
    align-items: center;
    gap: 5px;
  }
  p,
  li {
    color: #969eb2;
    line-height: 1.75;
    font-size: 16px;
  }
  .footer-content-wrapper h2 {
    margin-bottom: 35px;
  }
  .links-wrapper h3,
  .recent-posts h3 {
    color: #fff;
    font-weight: 500;
    text-transform: capitalize;
    margin: 20px 0 38px 0;
    padding: 0 0 20px 0;
    font-size: 24px;
    line-height: 1em;
  }
  ul {
    list-style-type: none;
    margin: 0;
    padding: 0;
  }
  .links-wrapper ul {
    margin: -5px 0;
    padding: 0;
  }
  .links-wrapper li {
    display: block;
  }
  .links-wrapper a {
    font-size: 16px;
    font-weight: 400;
    padding: 0 0 0 16px;
    margin-bottom: 11px;
    color: #969eb2;
    display: block;
    width: max-content;
    max-width: 100%;
  }
  .post-wrapper {
    display: flex;
    gap: 8px;
    margin-bottom: 10px;
  }
  .post-wrapper .post-title-wrapper {
    color: #fff;
    font-weight: 500;
    font-size: 16px;
    line-height: 26px;
    margin: 0 0 8px 0;
    text-transform: capitalize;
  }
    .post-wrapper h4{
    margin-bottom: 0;
    }
    .post-wrapper a{
    color: #fff;
    }
  .post-title-wrapper a:hover {
    color: #04ce78;
  }
  .post-date a {
    font-weight: 400;
    line-height: 1.2;
    text-transform: capitalize;
    color: #969eb2;
    text-decoration: none;
    outline: 0;
  }
  .post-wrapper {
    display: flex;
    height: 80px;
  }
  h3::after {
    border-radius: 10px;
    height: 2px;
    width: 92px;
    background-color: transparent;
    background-image: linear-gradient(to right, #04ce78, transparent);
    content: "";
    position: absolute;
    top: 61px;
    left: 17px;
  }
  img {
    object-fit: cover;
    border-radius: 10px;
    width: 80px;
  }
  .footer-two {
    background-color: var(--site-primary-color);
    padding-top: 30px;
    padding-bottom : 10px;
  }
  .footer-two p,
  .footer-two li {
    color: #fff !important;
  }
  .footer-two > .wrapper {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  .social-links-wrapper {
    display: flex;
    gap: 50px;
    margin-bottom: 18px;
  }
    .recent-posts{
    padding-bottom: 50px;
    }
    .post-wrapper img{
    height: 100%;
    width: auto;
    }
`

export default FooterStyleWrapper
