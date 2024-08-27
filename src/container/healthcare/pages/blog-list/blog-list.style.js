import styled from "styled-components"

const BlogListStyle = styled.div`
  .blog-list-image img {
    height: 50rem;
    width: 100%;
    object-fit: cover;
    border-radius: 2rem;
  }
  .blog-list-meta,
  .blog-list-meta span {
    display: flex;
    gap: 1rem;
    align-items: center;
  }
  .blog-list-meta {
    gap: 3rem;
  }

  article {
    position: relative;
  }

  .blog-list-detail h3 {
    font-size: 3.5rem;
  }
  .blog-list-category {
    position: absolute;
    right: 4rem;
    top: 2rem;
  }
  .blog-list-category > a {
    color: var(--site-alt-text-color);
    background: #2ac28e;
    padding: 0.4rem 1.5rem;
    border-radius: 0.9rem;
  }
  .blog-list-content .blog-sidebar {
    border-radius: 2rem;
  }

  .blog-list-detail p {
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
`

export default BlogListStyle
