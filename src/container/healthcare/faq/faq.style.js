import styled from "styled-components"

const FaqStyleWrapper = styled.section`
background: var(--site-primary-color);
.faq-semi-title{
margin-top: 0;
display: block;
font-sizE: 18px;
font-weight: 500;
color: var(--site-secondary-color);
margin-bottom: 24px;
padding-top: 5px;
text-transform: uppercase;
line-height: 28px;
}
.faq-title{
color: #fff;
margin-bottom: 24px;
margin-top: -0.2em;
text-transform: capitalize;
font-weight: 600;
font-size: 48px;
line-height: 1.125;
}
.faq-item{
border-radius: 20px;
margin-bottom: 24px;
transition: 0.4s ease-in-out;
overflow: hidden;
background-color: #f5f7Fa;
text-align: left;
position: relative;
z-index: 3;
}
.faq-item-title{
width: 100%;
font-size: 18px;
font-weight: 800;
border: 0;
border-color: #D8DDE1;
color: #333;
background-color: transparent;
border-radius: 0;
min-height: 56px;
gap: 10px;
margin-bottom: 0;
text-align: left;
transition: 0.3s;
cursor: pointer;
display: flex;
align-items: center;
-webkit-box-align: center;
justify-content: space-between;
padding: 22px 45px 22px 30px;

}
.faq-item-content{
border-radius: 0;
border: none;
padding: 0px 30px 30px 30px;
margin-top: -7px;
color: #788094;
}
.faq-item-collapsible{
height: 0px;
transition: height 0.2s;
}
.faq-item-collapsible-show{
height: 100% !important;
}
.column-row{
    align-items: center;
}
    img{
    width: 100%;
    }
`
export default FaqStyleWrapper
