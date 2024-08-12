import styled from "styled-components"
const HeaderStyle = styled.div`
    .top-header-content {
        display: flex;
        justify-content: space-between;
        align-items: center;
    }
    .top-right-content ul {
        display: flex;
        gap: 2rem;
        align-items: center;
        list-style: none;
        margin: 0;
    }
    .top-left-content ul {
        display: flex;
        gap: 3rem;
        list-style: none;
        align-items: center;
        color: var(--site-alt-text-color);
        margin: 0;
    }
    .top-left-content .icons-items {
        width: 2rem;
        height: 2rem;
    }
    .top-left-content li {
        display: flex;
        gap: 1rem;
        align-items: center;
        font-size: 1.6rem;
    }
    .top-right-content svg {
        color: var(--site-alt-text-color);
    }
    .top-right-content li a {
        display: flex;
        align-items: center;
        justify-content: center;
        text-align: center;
        cursor: pointer;
    }
    .top-header-section {
        background-color: var(--site-secondary-color);
        padding: 1.2rem 0;
    }
    .header-section-wrapper {
        display: grid;
        gap: 3rem;
        align-items: center;
        grid-template-columns: auto 1fr auto;
        justify-content: space-between;
        padding: 2.5rem 0;
    }
    .header-section {
        display: flex;
        align-items: center;
    }
    .header-left-content {
        justify-content: left;
    }
    .header-branding .brand-logo img {
        max-height: 6rem;
        max-width: 32rem;
        height: inherit;
        width: inherit;
    }
    .header-center-content {
        justify-content: center;
    }
    .header-right-content {
        justify-content: right;
    }
    .header-center-content ul {
        display: flex;
        gap: 2rem;
        align-items: center;
        list-style: none;
        margin: 0;
    }
    .header-center-content a {
        font-size: 1.7rem;
        font-weight: 600;
    }
    .header-left-content h2 {
        font-size: 4.5rem;
        letter-spacing: 0.2rem;
    }
    .header-right-content svg {
        width: 3rem;
        height: 3rem;
        margin-right: 2rem;
    }
    .search-backdrop {
        background: rgba(0, 0, 0, 0.95);
        position: fixed;
        top: 0;
        right: 0;
        width: 100%;
        min-height: 100%;
        z-index: -1;
        opacity: 0;
        visibility: visible;
        transition: all ease 0.4s;
    }
    .search-backdrop button,
    .search-backdrop form {
        position: absolute;
    }
    .search-backdrop button {
        top: 40px;
        right: 40px;
        width: 60px;
        height: 60px;
        border: 1px solid #333;
        font-size: 22px;
        border-radius: 50%;
        transform: rotate(0);
        transition: all ease 0.4s;
    }
    .active {
        opacity: 1 !important;
        z-index: 100 !important;
    }
    .search-backdrop form {
        width: 60%;
        outline: none;
        transform: translate(-50%, -50%) scale(1);
        padding-bottom: 40px;
        top: 50%;
        left: 50%;
        display: inline-block;
        cursor: auto;
        width: 100%;
        max-width: 700px;
        transition: transform ease 0.4s, -webkit-transform ease 0.4s;
    }
    .search-backdrop > button > svg {
        top: 4px;
        right: 5px;
        position: absolute;
    }
    .search-backdrop input[type="text"] {
        font-size: 18px;
        height: 70px;
        width: 100%;
        border: 2px solid #333;
        background: transparent;
        color: #fff;
        border-radius: 50px;
        outline: none;
    }
    form button {
        transform: scale(1.1);
        position: absolute;
        top: -10px !important;
        background: transparent;
        border: none !important;
        font-size: 24px;
        right: 12px;
        color: #fff;
        width: 70px;
        height: 70px;
        transition: all ease 0.4s;
    }
    .navbar-search {
        background: none;
        border: none;
    }
    @media screen and (max-width: 1100px) {
        .header-right-content > button,
        .header-center-content {
            display: none;
        }
    }
    @media screen and (max-width: 991px) {
        .top-right-content {
            display: none;
        }
        .top-header-content {
            justify-content: center;
        }
        .header-section-wrapper {
            grid-template-columns: auto auto;
        }
    }
    @media screen and (max-width: 767px) {
        .top-header-section {
            display: none;
        }
    }
`
export default HeaderStyle
