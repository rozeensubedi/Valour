import styled from "styled-components"

const LatestBlogStyle = styled.section`
  margin-bottom: 7rem;
  .blog-date-comment {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 1.5rem;
    color: var(--site-secondary-color);
    border-bottom: 0.1rem solid #eeee;
    padding-bottom: 1.5rem;
  }
  .blog-comment,
  .blog-comment span,
  .blog-date,
  .blog-date span {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    font-weight: 500;
    font-size: 1.4rem;
  }
  .blog-content-detail {
    border-radius: 2rem;
    box-shadow: 0px 6px 30px 0px rgba(26, 26, 26, 0.07);
    overflow: hidden;
  }
  .blog-content-info h3 {
    font-weight: 600;
    font-size: 2.3rem;
  }
  .blog-content-info p {
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
  .blog-content-info .site-button {
    background-color: transparent;
    color: var(--site-secondary-color);
    border-bottom: 0.1rem solid;
    border-radius: 0;
    padding: 0;
  }
  .blog-content-info .site-button:hover {
    color: var(--site-primary-color);
  }
  .blog-content-image img {
    height: 25rem;
    width: 100%;
    object-fit: cover;
  }
  .blog-content-info {
    padding: 2rem 2rem 3rem;
  }
`

export default LatestBlogStyle
