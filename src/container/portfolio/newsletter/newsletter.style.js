import styled from "styled-components";

const NewsletterStyle = styled.section`
.newsletter-wrapper{
background: #eff0f4;
padding: 8rem 4rem;
text-align: center;
border-radius: 3rem;
}
p{
font-size: var(--site-font-size-small);

}
.site-title{
font-weight: 800 !important;
}
.site-title span{
font-weight: 200;
}
.email-wrapper{
display: flex;
background: #fff;
padding: 0.5rem;
border-radius: 1.5rem;
width: 50%;
margin: auto;
}
.email-wrapper > input, ::placeholder{
border: none;
outline: none;
font-size: var(--site-font-size-normal);
}
input[type="submit"]{
background: linear-gradient(145deg,var(--site-primary-color),var(--site-secondary-color));
}

`;

export default NewsletterStyle;