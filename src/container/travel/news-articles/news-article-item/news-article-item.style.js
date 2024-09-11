import styled from "styled-components"

const NewsArticleItemStyle = styled.article`
  .blog-content-detail {
    border-radius: 2rem;
    background-color: var(--site-secondary-bg-color);
    min-height: 50rem;
    overflow: hidden;
    position: relative;
  }
  .blog-content-detail:hover .blog-content-image {
    -webkit-clip-path: polygon(0 0, 100% 0, 100% 100%, 0 100%);
    clip-path: polygon(0 0, 100% 0, 100% 100%, 0 105%);
  }
  .blog-content-detail .blog-content-image {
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
  .blog-content-image img {
    opacity: 0.7;
    height: 100%;
    width: 100%;
    background: linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5));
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
    width: 72%;
    padding: 1rem;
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
    gap: 1rem;
    font-weight: 300;
  }
  .blog-description-content {
    padding: 2rem 3rem;
    min-height: 25rem;
  }
  .blog-description-content a:not(:hover),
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
    width: 19rem;
    height: 19rem;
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
    border: 0.2rem dashed var(--site-bg-color);
    -webkit-transform: translateY(-50%);
    transform: translateY(-50%);
    -webkit-transition: all 500ms ease;
    transition: all 500ms ease;
  }
  .curved-text-wrapper:before {
    top: 50%;
    content: "";
    width: 12.6rem;
    height: 12.6rem;
    position: absolute;
    border-radius: 100%;
    border: 0.2rem dashed var(--site-bg-color);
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
    width: 19rem;
    height: 19rem;
    position: absolute;
    border-radius: 100%;
    border: 3.2rem solid rgba(255, 255, 255, 0.2);
    -webkit-transform: translateY(-50%);
    transform: translateY(-50%);
  }
  .external-link-svg {
    position: absolute;
  }
  .blog-description-content p {
    display: -webkit-box;
    -webkit-line-clamp: 4;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
  @media only screen and (min-width: 768px) and (max-width: 1200px) {
    .author-and-date {
      width: 90%;
    }
    .blog-description-content {
      padding: 2rem;
    }
  }
  @media only screen and (max-width: 767px) {
    .author-and-date {
      width: 65%;
    }
    .blog-description-content {
      padding: 4rem 3rem;
    }
  }
`

export default NewsArticleItemStyle
