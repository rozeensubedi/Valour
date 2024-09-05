import styled from "styled-components"

export const CtaStyle = styled.section`
  color: var(--site-alt-text-color);
  background: linear-gradient(
    278deg,
    rgba(2, 0, 36, 1) 0%,
    var(--site-primary-color) 0%,
    var(--site-secondary-color) 46%,
    rgba(116, 117, 231, 1) 89%
  );
  position: relative;
  margin-top: 9rem;
  margin-bottom: 20rem;
  padding-bottom: 12rem;

  .section-header .site-title {
    color: var(--site-alt-text-color);
  }

  .cta-section-info {
    background-color: var(--site-bg-color);
    color: var(--site-text-color);
    border-radius: 1.5rem;
    box-shadow: 0 6px 30px 5px rgba(0, 0, 0, 0.14);
    display: flex;
    gap: 2rem;
    justify-content: space-between;
    align-items: center;
    padding: 3rem;
    height: 100%;
  }

  .cta-button {
    display: flex;
    align-items: center;
    gap: 1rem;
  }

  .cta-image img {
    width: 18rem;
    object-fit: contain !important;
    max-width: 100%;
  }

  .cta-section-content {
    position: absolute;
    bottom: -11rem;
    left: 0;
    width: 100%;
  }

  @media only screen and (max-width: 767px) {
    margin-bottom: 9rem;
    padding-bottom: 9rem;
    .cta-section-content {
      position: relative;
      bottom: 0;
      margin-top: 5rem;
    }

    .site-section.site-cta-section {
      padding: 10rem 0;
    }

    .cta-section-content .cta-section-info {
      margin-bottom: 3rem;
    }
  }
`
