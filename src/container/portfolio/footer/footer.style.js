import styled from "styled-components"

const FooterStyle = styled.footer`
  background: var(--site-primary-color);
  text-align: center;
  color: white;

  a,  a:hover {
   color: white;
   text-decoration: none;

  }


  .footer-header {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
  }


  .footer-menu {
    display: flex;
    gap: 20px;
    font-weight: 700;
  }

  .footer-menu a {
    position: relative;
  }

  .footer-menu a::after {
    content: "";
    position: absolute;
    left: 0;
    bottom: 0;
    width: 100%;
    height: 2px; 
    background-color: white; 
    transform: scaleX(0);  
    transform-origin: left; 
    transition: transform 0.3s ease-in-out;
  }

  .footer-menu a:hover::after {
    transform: scaleX(1); 
    transform-origin: left;  
  }

  .footer-menu a::after {
    transform-origin: right; 
  }
 
`

export default FooterStyle
