import styled from "styled-components"

const RecentWorkStyle = styled.section`
  .recent-work-image {
    position: relative;
    overflow: hidden;
    border-radius: 2rem;
    box-shadow: 0 10px 30px 0 #2b2b2b33;
  }
  .recent-work-image img {
    width: 100%;
    height: 50rem;
    object-fit: cover;
  }
  .recent-work-detail {
    display: flex;
    align-items: center;
    padding: 2rem 3rem;
    background: linear-gradient(
      145deg,
      var(--site-primary-color),
      var(--site-secondary-color)
    );
    justify-content: space-between;
    border-radius: 1.5rem;
    color: var(--site-alt-text-color);
    opacity: 0;
    visibility: hidden;
    transition: 0.4s;
  }
  .site-recent-work .recent-work-detail {
    position: absolute;
    bottom: -12rem;
    left: 50%;
    width: 90%;
    transform: translate(-50%);
  }
  .recent-work-detail .site-title {
    color: var(--site-alt-text-color);
  }
  .recent-work-detail p {
    margin: 0;
    display: -webkit-box;
    -webkit-line-clamp: 3;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
  .recent-work-image:hover .recent-work-detail {
    bottom: 2rem;
    opacity: 1;
    visibility: visible;
  }
  .recent-work-icon {
    transform: rotate(0deg);
    transition: 0.5s;
  }
  .recent-work-image:hover .recent-work-icon {
    transform: rotate(360deg);
  }
  @media only screen and (max-width: 567px) {
    .recent-work-detail {
      padding: 1rem 2rem;
    }
    .recent-work-image img {
      height: 40rem;
    }
  }
`

export default RecentWorkStyle
