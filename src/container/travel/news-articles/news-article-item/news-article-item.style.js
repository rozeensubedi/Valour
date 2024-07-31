import styled from "styled-components"

const NewsArticleItemStyle = styled.article`
  .blog-item {
    overflow: hidden;
    border-radius: 2rem;
    background-color: var(--site-bg-color);
    position: relative;
  }
  .blog-item:hover .blog-item-image-hover {
    -webkit-clip-path: polygon(0 0, 100% 0, 100% 100%, 0 100%);
    clip-path: polygon(0 0, 100% 0, 100% 100%, 0 105%);
  }
  .blog-item .blog-item-image-hover {
    position: absolute;
    height: 100%;
    width: 100%;
    top: 0;
    right: 0;
    -webkit-clip-path: polygon(0 0, 100% 0%, 100% 0, 0 0);
    clip-path: polygon(0 0, 100% 0%, 100% 0, 0 0);
    -webkit-transition: all 700ms ease;
    transition: all 700ms ease;
    object-fit: cover;
    z-index: 10;
    background: #333;
  }
  .blog-item-image-hover img {
    opacity: 0.6;
    height: 100%;
    width: 100%;
    background: linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5));
  }
  .blog-title a {
    color: inherit;
    font-weight: 700;
  }
  .blog-image {
    overflow: hidden;
  }
  .blog-image img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  .author-date-image {
    position: relative;
  }
  .author-and-date {
    position: absolute;
    bottom: -2.5rem;
    left: 50%;
    width: 70%;
    padding: 1rem 2rem;
    font-size: 1.4rem;
    border-radius: 6rem;
    background: #626166;
    border: 0.3rem solid var(--site-primary-color);
    display: flex;
    justify-content: space-between;
    transform: translate(-50%);
  }
  .author-and-date > a {
    display: flex;
    align-items: center;
    gap: 10px;
    font-weight: 300;
  }
  .blog-description-content {
    padding: 2rem 3rem;
    color: var(--site-text-color);
  }
  .blog-description-content a,
  .blog-description-content {
    color: var(--site-text-color);
  }

  .vertical-border {
    border: 0.05rem solid #fff;
  }
  .curved-text-wrapper {
    top: 50%;
    left: 0;
    right: 0;
    width: 190px;
    height: 190px;
    display: -webkit-box;
    display: -ms-flexbox;
    display: flex;
    margin: 0 auto;
    position: absolute;
    -webkit-box-align: center;
    -ms-flex-align: center;
    align-items: center;
    border-radius: 100%;
    -webkit-box-pack: center;
    -ms-flex-pack: center;
    justify-content: center;
    border: 2px dashed #fff;
    -webkit-transform: translateY(-50%);
    transform: translateY(-50%);
    -webkit-transition: all 500ms ease;
    transition: all 500ms ease;
  }
  .curved-text-wrapper:before {
    top: 50%;
    content: "";
    width: 126px;
    height: 126px;
    position: absolute;
    border-radius: 100%;
    border: 2px dashed #fff;
    -webkit-transform: translateY(-50%);
    transform: translateY(-50%);
  }

  .curved-text-wrapper > .rotating-curved-text {
    fill: #fff;
    animation: spin 5000ms infinite linear;
  }
  .curved-text-wrapper:after {
    top: 50%;
    content: "";
    width: 190px;
    height: 190px;
    position: absolute;
    border-radius: 100%;
    border: 32px solid rgba(255, 255, 255, 0.2);
    -webkit-transform: translateY(-50%);
    transform: translateY(-50%);
  }
  .external-link-svg {
    position: absolute;
  }
`

export default NewsArticleItemStyle
