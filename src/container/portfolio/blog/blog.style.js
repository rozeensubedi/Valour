import styled from "styled-components"

const BlogStyle = styled.section`
text-align: center;
  .blog-item,
  .blog-item img {
    position: relative;
    border-radius: 1.5rem;
    height: 45rem;
    transition: all 0.5s linear;
  }

  .header-content{
  font-size: var(--site-font-size-small);

  }

  .blog-item {
    overflow: hidden;
  }
  .blog-item:hover.blog-item img {
    transform: scale(1.1);
  }
  .blog-item:hover.blog-item .blog-item-content {
    background: linear-gradient(
		260deg,
		var(--site-primary-color) 0%,
		var(--site-secondary-color) 100%
	);
  }
  .blog-item:hover.blog-item .date, .blog-item:hover.blog-item .comment{
    color: #fff;
  }

  .blog-item-meta {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  .date,
  .comment {
    color: var(--site-primary-color);
  }
  .blog-item-content {
    position: absolute;
    bottom: 5%;
    left: 5%;
    width: 90%;
    background: #fff;
    padding: 1rem;
    border-radius: 1.5rem;
    transition: all 0.5s ease-in-out;
  }
  @media (max-width: 991px) {
    .blog-item {
      width: 50%;
      margin: auto;
    }
  }
`

export default BlogStyle
