import styled from "styled-components"

const CaseStudyStyle = styled.section`
  .case-study-showcase,
  .case-study-content {
    height: 100%;
    width: 100%;
    border-radius: 1.5rem;
  }

  .case-study-showcase img {
    height: 55rem;
    max-width: 100%;
    width: 100%;
    border-radius: 1.2rem;
    object-fit: cover;
  }

  .case-study-content {
    background: var(--site-primary-bg-color);
    padding: 4.5rem;
    height: fit-content;
  }
  .column {
    align-self: stretch;
  }
  .meta-tag {
    display: inline;
  }
  .view-case-study,
  .view-case-study:hover {
    color: #fff !important;
  }

  .case-study-title {
    padding-top: 18rem;
    font-weight: 400;
    position: relative;
    display: inline-block !important;
  }
  .title-wrapper,
  .title-wrapper:hover {
    color: #000;
  }
  .case-study-title:after {
    position: absolute;
    background: #000;
    content: "";
    width: 0%;
    height: 2px;
    bottom: 0;
    left: 0;
    transition: all 0.5s ease-in-out;
  }
  .case-study-content:hover .case-study-title:after {
    width: 100%;
  }
  .content {
    font-weight: 400;
    line-height: 3rem;
    margin-bottom: 0;
    margin-top: 0.3rem;
  }
  .button {
    margin-top: 2em;
  }

  @media only screen and (max-width: 991px) {
    .title-wrapper {
      display: block;
    }
    .case-study-title {
      padding-top: 1.5rem;
    }
  }
`
export default CaseStudyStyle
