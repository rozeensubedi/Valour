import styled from "styled-components";

const FooterStyle = styled.footer`
background: #222328;
color: #fff;
.site-section{
padding-top: 4rem !important;
padding-bottom: 2rem !important;
}
a.button{
background: transparent;
font-size: var(--site-font-size-normal);
font-weight: 500;
border-width: 2px !important;
border-radius: 3.1rem;
transition: all 0.4s ease-in-out;
color: #fff;
display: inline-flex;
align-items: center;
justify-content: center;
gap: 1.3rem;
}
a.button:hover{
background: var(--site-primary-color);
border-color: var(--site-primary-color);
}
.button:hover.button svg{
color: #fff !important;
}
.footer-bottom .column{
align-self: center;
}
.footer-bottom{
border-top: 1px solid #686868;
padding-top: 1rem;
}
p{
margin: 0 !important;
padding: 1rem 0;
}
ul, li{
margin-left: 0.3rem !important;
}
.footer-bottom span{ 
display: inline-block;
}
.footer-bottom > div > div> span{
padding:0 2.8rem;
}
.footer-bottom > div > div > span:first-child{
border-right: 1px solid #686868;

}
`;

export default FooterStyle