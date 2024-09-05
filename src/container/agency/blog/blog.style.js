import styled from "styled-components"

const BlogStyle = styled.section`
  .blog-section-content {
    box-shadow: 0px 0px 0px 0px rgba(0, 0, 0, 0.5);
    position: relative;
    border-radius: 1.2rem;
    overflow: hidden;
  }
  .blog-content-image {
    position: relative;
  }
  .blog-content-image img {
    width: 100%;
    height: 65rem;
    object-fit: cover;
  }
  .blog-content-image:before {
    position: absolute;
    bottom: 0;
    left: 0;
    width: 100%;
    height: 100%;
    display: block;
    content: "";
    background: linear-gradient(
      to bottom,
      rgba(15, 15, 15, 0),
      rgba(15, 15, 15, 0.95) 100%
    );
    z-index: 0;
  }
  .blog-content-detail {
    position: absolute;
    bottom: 0rem;
    padding: 3rem;
    width: 100%;
  }
  .blog-content-detail span {
    display: block;
    margin-bottom: 1rem;
  }
  .blog-content-detail h3 {
    font-size: 2.5rem;
  }
  .blog-content-detail .button {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    padding: 1rem 0;
  }
  .swiper {
    padding-top: 8rem;
  }
  .arrow-btn {
    position: absolute;
    top: 0.5rem;
    right: 0.5rem;
  }
  .arrow-btn button {
    padding: 1rem;
    background: rgba(35, 33, 33, 1);
    margin: 0 0.5rem;
    border-radius: 50%;
  }
`
export default BlogStyle
