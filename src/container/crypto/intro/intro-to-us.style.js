import styled from "styled-components"

const IntroToUsStyle = styled.section`

.intro-left-content > p{
  font-size: 2rem;
}
.intro-feature-list h4{
  display: flex;
  gap: 1rem;
  align-items: center;
  font-size: 2.4rem;
  font-weight: 700;
}
.intro-feature-list svg{
  background: var(--site-primary-color);
  display: block;
  width: 2rem;
  height: 2rem;
  padding: 0.5rem;
  border-radius: 50%;
}
.intro-feature-content{
  padding: 1rem 0 1rem 2rem;
}
.intro-feature-content p{
  padding-left: 3rem;
}
.intro-image-content{
  text-align: right;
  margin-right: -1rem;
}

`

export default IntroToUsStyle
