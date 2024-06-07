import styled from "styled-components"

export const FooterStylingWrapper = styled.div`
background-color: #000;
color: #fff;
a{
color: white;
text-decoration: none;
}
ul{
margin-bottom: 0;
padding-left: 0;
list-style-type: none;
margin-left: 0 !important;

}
ul li{
color: #eee;
margin-bottom: 13px;
}
ul li >a{
color: #eee;
display: inline-block;
outline: 0 !important;

}
.footer-wrapper{
width: 95%;
margin: auto;
padding: 100px 0 75px 0;
}
.footer-wrapper .footer-title{
font-size: 33px;
}   
.footer-list-title{
font-size : 22px !important;
margin-bottom: 25px;
font-weight: 700;
}
.footer-area li > a{
font-size: 15px;
}
.social-links {
display: flex;
gap: 10px;
justify-content: flex-start;
}
.social-links a{
border: 1px solid #333;
display: flex;
justify-content: center;
align-items: center;
border-radius: 50%;
padding: 8px;
}
`
