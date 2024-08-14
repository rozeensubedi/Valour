import styled from "styled-components"

const HeaderStyleWrapper = styled.header`
    background-color: var(--site-primary-color);
    color: #fff;

    .site-header-wrapper {
        display: grid;
        gap: 3rem;
        align-items: center;
        grid-template-columns: auto 1fr auto;
        justify-content: space-between;
        padding: 2rem 0;
    }

    .site-title a {
        color: inherit;
    }

    .header-section {
        display: flex;
        align-items: center;
    }

    .header-section-left {
        justify-content: left;
    }

    .header-section-middle {
        justify-content: center;
    }

    .header-section-right {
        justify-content: right;
    }

    .header-section-left h2 {
        letter-spacing: 0.4rem;
    }

    .nav-list {
        display: flex;
        gap: 3rem;
        flex-wrap: wrap;
        list-style-type: none;
        padding: 0;
        margin: 0;
    }

    .nav-list a {
        display: flex;
        gap: 0.6rem;
        align-items: center;
        font-size: var(--site-font-size-normal);
        font-weight: 500;
        color: var(--site-alt-text-color);
    }

    .navbar-button-wrapper a {
        display: inline-flex;
        background-color: transparent;
        color: var(--site-alt-text-color);
        border-color: #fff;
        padding: 1.5rem 3.5rem;
        border-radius: 3rem;
        line-height: 100%;
        font-size: var(--site-font-size-normal);
        font-weight: 600;
        cursor: pointer;
        border: 0.1rem solid var(--site-bg-color);
        text-transform: capitalize;
        transition: all 0.4s ease;
    }

    .navbar-button-wrapper a:hover {
        background-color: var(--site-secondary-color);
        border: 0.1rem solid transparent;
    }

    .nav-item {
        position: relative;
        padding: 3rem 0;
    }

    .sub-menu {
        position: absolute;
        top: 8rem;
        left: -165%;
        background: var(--site-bg-color);
        color: #333;
        padding: 4rem 2rem 2rem;
        border-radius: 1rem;
        min-width: 70rem;
        display: none;
        box-shadow: 0 0.5rem 1rem rgba(0, 0, 0, 0.15);
        z-index: 100;
        transition: 0.3s transform ease-in;
    }

    .nav-item:hover.nav-item > .sub-menu,
    .nav-item:hover.nav-item > .simple-sub-menu {
        display: block;
    }

    .sub-menu-wrapper {
        padding: 1rem 2rem;
    }

    .sub-menu-wrapper a {
        display: flex;
        gap: 0.5rem;
        align-items: flex-start;
        justify-content: flex-start;
    }

    .sub-menu-item {
        width: 100%;
        border: 0.1rem solid transparent;
        margin-bottom: 2rem;
        line-height: 2.5rem;
        transition: 0.3s all ease-in;
    }

    .sub-menu-item:hover {
        border: 1px solid #d5d2d2;
    }

    .sub-menu-item a {
        padding-top: 1rem;
        padding-bottom: 1rem;
        color: #4c5671;
        background: transparent;
        border: 1px solid transparent;
        padding: 10px;
        font-weight: 500;
        font-size: var(--site-font-size-normal);
    }

    .sub-menu-item img {
        margin-right: 1.2rem;
        padding: 1rem;
        background: #f0f0ff;
        width: 4.6rem;
        border-radius: 0.4rem;
    }

    .sub-menu-item h3 {
        margin: 0;
        padding: 0;
    }

    .sub-menu-item p {
        color: #497696;
        margin: 0;
        padding: 0;
    }

    .simple-sub-menu {
        position: absolute;
        top: 8rem;
        list-style-type: none;
        background-color: #fff;
        margin: 0;
        padding: 1rem 0;
        width: 25rem;
        border-radius: 1rem;
        box-shadow: 0 0.5rem 1rem rgba(0, 0, 0, 0.15);
        display: none;
    }

    .simple-sub-menu > li {
        padding: 1rem 2rem;
        color: #333;
    }

    .simple-sub-menu a {
        color: #333;
    }

    .simple-sub-menu > li:hover {
        cursor: pointer;
    }

    @media only screen and (max-width: 1100px) {
        .nav-list {
            display: none;
        }

        .navbar-button-wrapper {
            display: none;
        }

        .submenu-item {
            line-height: 0.4rem !important;
        }
    }
`

export default HeaderStyleWrapper
