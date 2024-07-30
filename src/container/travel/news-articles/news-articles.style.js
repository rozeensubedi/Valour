import styled from "styled-components"

const NewsArticlesSectionStyle = styled.section`
padding-top: 6rem;
padding-bottom: 3rem;
background-color: #fff;
  a {
    color: #fff;
  }
  img {
    object-position: 5% 15%;
    height: 200px;
    min-width: 100%;
    object-fit: cover;
  }
  .article-heading-paragraph {
    margin: 0 250px 30px;
    padding-top: 4px;
    font-weight: 300;
    font-size: var(--site-font-size-small);
  }
  @media only screen and (max-width: 767px) {
    .article-heading-paragraph {
     margin: 2rem auto;
    }
  }
`

export default NewsArticlesSectionStyle
