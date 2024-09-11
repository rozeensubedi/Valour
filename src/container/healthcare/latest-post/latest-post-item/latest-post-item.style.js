import styled from "styled-components";

const LatestPostItemStyle = styled.div`
  .blog-content-image {
    position: relative;
    border-radius: 0.5rem 0.5rem 0 0;
    overflow: hidden;
  }
   
  .blog-content-image img {
    width: 100%;
    height: 26rem;
    object-fit: cover;
    transition: 0.4s ease-in-out;
  }
  .blog-content-image img:hover {
    transform: scale(1.06);
  }
    button{
    color: var(--site-primary-color);
    padding: 0;
    }
    button:hover{
    color: var(--site-primary-color)
    }
  .blog-content-category {
    position: absolute;
    right: 2rem;
    top: 2rem;
    background: #2ac28e;
    color: var(--site-alt-text-color);
    padding: 0.4rem 1.5rem;
    border-radius: 0.9rem;
  }
  .blog-content-category a {
    color: var(--site-alt-text-color);
    font-size: 1.3rem;
    line-height: 1.5;
  }
  .blog-content-detail .site-title-medium {
    font-weight: 600;
  }
  .blog-content-meta {
    display: flex;
    gap: 3rem;
    row-gap: 0.5rem;
    flex-wrap: wrap;
    align-items: center;
    margin-bottom: 1.5rem;
  }
  .blog-content-meta span {
    display: flex;
    gap: 1rem;
    align-items: center;
    font-size: 1.6rem;
    color: #5c728e;
  }
  .blog-content-meta svg,
  .blog-content-detail a {
    color: var(--site-primary-color);
    font-weight: 500;
  }
  .blog-content-detail p {
    display: -webkit-box;
    -webkit-line-clamp: 3;
    -webkit-box-orient: vertical;
    overflow: hidden;
    margin: 1.5rem 0;
    color: #5c728e;
    font-size: 1.6rem;
  }
  .blog-content-detail {
    padding: 1.8rem 2.7rem 3rem 2.7rem;
  }
  .blog-section-content {
    border-radius: 1rem;
    border-bottom: 0.2rem solid var(--site-primary-color);
    box-shadow: 4px 4px 20px 0px rgba(0, 0, 0, 0.09);
  }
`
export default LatestPostItemStyle;