import styled from "styled-components";

const FooterStyle = styled.footer`
padding-top: 10rem;
.divider{
display: block;
width: 100%;
height: 1px;
background: #262933;
}
.footer-bottom a{
    font-size: var(--site-font-size-normal);
    margin-left: 2rem;
}
    .footer-bottom p{
    margin: 0;
    padding: 0;
    }
    .footer-bottom{
    padding: 2rem 0;
    }
    .footer-bottom .column-4{
    text-align: right;
    }
        @media only screen and (max-width: 1100px) {
    .footer-bottom .column-4{
    text-align: left;
   
    }
    .footer-bottom .column-4 > a{
     margin-left: 0;
    margin-right: 0;
    padding-left: 0;
    padding-right: 0;
    }
}
`;

export default FooterStyle;