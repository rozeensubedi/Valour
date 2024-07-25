import styled from "styled-components";

const ClientSectionStyle = styled.div`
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
      .client-info {
    position: absolute;
    top: 0;
    left: 0;
    padding: 5rem 4rem;
    color: var(--site-alt-text-color);
  }
`;

export default ClientSectionStyle;