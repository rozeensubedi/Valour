import styled from "styled-components"
const CaseStudyStyle = styled.section`
  .case-study-image,
  .case-study-content {
    height: 100%;
    width: 100%;
    border-radius: 1.5rem;
    overflow: hidden;
  }
  .case-study-image img {
    height: 55rem;
    width: 100%;
    object-fit: cover;
  }
  .case-study-content {
    background: var(--site-secondary-bg-color);
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    padding: 5rem;
    position: relative;
    z-index: 1;
  }
  .case-study-content:before,
  .case-study-content:after {
    content: "";
    border-radius: 50%;
    height: 25rem;
    width: 25rem;
    position: absolute;
    bottom: auto;
    opacity: 0.2;
    filter: blur(70px);
    z-index: -1;
  }
  .case-study-content:before {
    background-image: linear-gradient(
      45deg,
      var(--site-color-accent-1),
      var(--site-color-accent-2)
    );
    left: 0;
    top: auto;
    bottom: -5rem;
    right: auto;
  }
  .case-study-content:after {
    background-image: linear-gradient(
      45deg,
      var(--site-color-accent-3),
      var(--site-color-accent-4)
    );
    left: auto;
    top: -5rem;
    right: 0;
  }
`
export default CaseStudyStyle
