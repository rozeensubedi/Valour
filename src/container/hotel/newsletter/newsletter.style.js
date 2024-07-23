import styled from "styled-components";

const NewsletterStyle = styled.section`
padding: 4rem;
    .newsletter-content{
    align-items: center;
    }
    form{
    align-items: flex-end;
    }
    input[type="email"]{
    outline: none;
    border: none;
    font-size: var(--site-font-size-small);
    border-top: none;
    border-left: none;
    border-right: none;
    border-bottom: 1px solid #333;
    border-radius: 0px ;
    padding: 1rem 0;
    }
`;

export default NewsletterStyle;