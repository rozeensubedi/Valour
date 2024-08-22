import styled from "styled-components"
const ServiceItemStyle = styled.div`
    border-radius: 1.5rem;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    align-items: center;
    padding: 4rem;
    background: linear-gradient(180deg, var(--site-seconadary-bg-color) 20%, rgba(19, 19, 19, 0.4));
    -webkit-backdrop-filter: blur(4px) opacity(0.95);
    backdrop-filter: blur(4px) opacity(0.95);
    min-height: 30rem;
    align-content: center;
    text-align: center;
`
export default ServiceItemStyle
