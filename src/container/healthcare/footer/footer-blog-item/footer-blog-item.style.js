import styled from "styled-components"

const FooterBlogItemStyle = styled.div`
  .post-wrapper {
    display: flex;
    gap: 2rem;
  }
  .post-wrapper .post-title-wrapper {
    color: var(--site-alt-text-color);
    font-weight: 500;
    font-size: var(--site-font-size-normal);
    line-height: 26px;
    margin: 0 0 8px 0;
    text-transform: capitalize;
  }
  .post-wrapper img {
    object-fit: cover;
    border-radius: 1rem;
    width: 8rem;
    height: 8rem;
  }
  .post-date {
    display: flex;
    gap: 1.5rem;
    align-items: center;
  }

  .post-wrapper img {
    height: 85px;
    width: auto;
  }
  .post-wrapper a {
    color: var(--site-alt-text-color);
  }
`
export default FooterBlogItemStyle
