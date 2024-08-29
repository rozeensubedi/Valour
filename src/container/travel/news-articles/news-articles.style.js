import styled from "styled-components"

const NewsArticlesSectionStyle = styled.section`
  .site-blog-section a {
    color: var(--site-alt-text-color);
  }
  img {
    object-position: 5% 40%;
    height: 26rem;
    min-width: 100%;
    object-fit: cover;
  }
  @media only screen and (min-width: 992px) {
    .site-blog-section .section-subtitle {
      padding-left: 18rem;
    }
      .section-header .sub-title .site-title{
       text-align: center; 
       justify-content: center;

      }
  }
      @media only screen and (max-width: 1024px) {
      .section-header{
       text-align: center; 
       justify-content: center;
  }
`

export default NewsArticlesSectionStyle
