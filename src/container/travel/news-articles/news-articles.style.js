import styled from "styled-components"

const NewsArticlesSectionStyle = styled.section`
  .site-blog-section a {
    color: #fff;
  }
  img {
    object-position: 5% 40%;
    height: 26rem;
    min-width: 100%;
    object-fit: cover;
  }
  @media only screen and (min-width: 992px) {
    .site-blog-section .column-7 p {
      padding-left: 18rem;
    }
  }
`

export default NewsArticlesSectionStyle
