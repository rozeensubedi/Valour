import styled from "styled-components"

const BlogStyle = styled.section`
  .blog-content-image {
    position: relative;
    overflow: hidden;
    border-radius: 2rem;
  }
  .blog-content-image img {
    width: 100%;
    height: 55rem;
    object-fit: cover;
  }
  .blog-content-image:before {
    position: absolute;
    bottom: 0;
    left: 0;
    width: 100%;
    height: 100%;
    display: block;
    z-index: 1;
    content: "";
    background: linear-gradient(
      to bottom,
      rgba(15, 15, 15, 0),
      rgba(15, 15, 15, 0.95) 100%
    );
    transition: opacity 0.90s cubic-bezier(0.05, 0.2, 0.1, 1);
    cursor: pointer;
  }
  .blog-section-content:hover .blog-content-image:before {
    background: linear-gradient(
      to bottom,
      rgba(0, 0, 0, 0.3) 0%,
      var(--site-primary-color) 100%
    );
  }

  .blog-content-category {
    position: absolute;
    top: 2rem;
    left: 2rem;
    font-size: 1.2rem;
    font-weight: 600;
    border-radius: 1.5rem;
    background-color: var(--site-bg-color);
    text-transform: uppercase;
    padding: 0.5rem 1rem;
    box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1),
      0 1px 2px -1px rgba(0, 0, 0, 0.1);
    color: var(--site-primary-color);
    z-index: 11;
  }
  .blog-content-meta {
    display: flex;
    gap: 4rem;
    row-gap: 1rem;
    flex-wrap: wrap;
    align-items: center;
  }
  .blog-content-meta a {
    display: flex;
    gap: 1rem;
    align-items: center;
    line-height: 1;
    color: #d4d4d4;
  }
  .blog-content-detail {
    position: absolute;
    bottom: 0;
    padding: 3rem;
    z-index: 12;
  }
  .blog-content-detail .site-title {
    color: var(--site-alt-text-color);
  }
`

export default BlogStyle
