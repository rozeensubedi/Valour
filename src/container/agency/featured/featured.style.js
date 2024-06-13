import styled from "styled-components"

export const FeaturedStyle = styled.div`
  .featured-icons img {
    width: 9rem;
    height: 9rem;
    padding: 1.4rem;
    object-fit: cover;
  }
  .featured-icons {
    position: relative;
    display: inline-block;
  }
  .featured-icons:before {
    content: "";
    width: 100%;
    height: 100%;
    background: var(--site-primary-color);
    position: absolute;
    top: 0px;
    left: 0px;
    border-radius: 50%;
    z-index: -1;
    transition: 400ms ease-in-out;
  }
  .featured-icons:after {
    content: "";
    width: 100%;
    height: 100%;
    background: #ffdfd3;
    position: absolute;
    top: 0.5rem;
    left: 0.5rem;
    border-radius: 50%;
    z-index: -2;
    transition: 400ms ease-in-out;
  }
  .featured-content-info {
    padding: 4rem 3rem;
    position: relative;
    z-index: 1;
    min-height: 42rem;
    background-color: var(--site-bg-color);
    margin-bottom: 3rem;
    box-shadow: 0 0 2rem rgba(0, 0, 0, 0.1);
  }
  .featured-content-info:hover {
    background-color: var(--site-primary-color);
    color: var(--site-alt-text-color);
  }

  .featured-right-content {
    position: relative;
    width: 100%;
  }
  .featured-right-content .client-section-image {
    height: 87rem;
    position: relative;
  }
  .client-section-image img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  .featured-button-area {
    position: relative;
    text-align: center;
    margin-top: -6.8rem;
  }
  .featured-button {
    display: inline-block;
    padding: 1rem 1rem 0px 1rem;
    background: #e3ebff;
  }
  .site-section.site-featured-section {
    background-color: #e3ebff;
    padding-top: 10rem;
    padding-bottom: 10rem;
  }
  .client-info {
    position: absolute;
    top: 0;
    left: 0;
    padding: 5rem 4rem;
    color: var(--site-alt-text-color);
  }
`
