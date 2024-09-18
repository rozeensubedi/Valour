import styled from "styled-components"
import PlaceholderLandscape from "../../../../common/assets/images/placeholder-landscape.webp"

const BlogPageStyle = styled.div`
  --site-heading-color: #fff;
  .blog-page-banner {
    min-height: 30rem;
    position: relative;
    color: var(--site-alt-text-color);
    padding: 12rem 0;
    background-image: url(${PlaceholderLandscape});
    margin-bottom: 5rem;
  }
  .blog-page-banner: before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.66);
  }
  .blog-content-image img {
    width: 100%;
    height: 50rem;
    object-fit: cover;
  }
  .blog-content-info p {
    font-size: 1.8rem;
  }
  .blog-sidebar {
    margin-bottom: 4rem;
    padding: 5rem;
    border: 0.1rem solid #dddddd;
  }
  .search-button {
    display: flex;
    flex: auto;
    flex-wrap: nowrap;
    max-width: 100%;
    border: 1px solid #e9e9e9;
    width: 100%;
    height: 50px;
    text-indent: 15px;
    color: var(--e-global-color-primary);
    cursor: pointer;
    line-height: 50px;
    margin-bottom: 10px;
  }
  .search-button input {
    border: none;
    height: 48px;
    padding: 0 15px;
    color: var(--e-global-color-text);
    font-size: 12px;
    flex-grow: 1;
    margin-left: 0;
    margin-right: 0;
    min-width: 3rem;
    outline: none;
  }
  .search-button button {
    margin-left: 0;
    border: none;
    border-radius: none;
    color: var(--e-global-color-primary);
    padding: 0 20px;
    font-size: 15px;
    min-width: 30%;
    background: #f8f8f8;
    font-weight: 600;
    -webkit-transition: all 300ms;
    transition: all 300ms;
    cursor: pointer;
  }
  .blog-recent-post ul {
    list-style: none;
    margin: 0;
  }
  .blog-recent-post li {
    padding-bottom: 1rem;
    margin-bottom: 1rem;
    border-bottom: 0.1rem dashed #c9c9c9;
  }
  .blog-recent-post h4 {
    font-weight: 500;
    margin: 0;
  }
  .blog-bammer-header ul,
  .blog-bammer-header li {
    margin: 0;
    list-style: none;
    display: flex;
    gap: 1.5rem;
    align-items: center;
  }
  .blog-bammer-header a {
    color: var(--site-alt-text-color);
    font-size: var(--site-font-size-normal);
    font-weight: 500;
  }
  @media only screen and (max-width: 600px) {
    .blog-bammer-header ul {
      flex-direction: column;
      align-items: start;
    }
  }
`

export default BlogPageStyle
