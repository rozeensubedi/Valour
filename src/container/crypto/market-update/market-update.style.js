import styled from "styled-components"

const MarketUpdateStyle = styled.section`
  .market-tables-detail ul {
    display: flex;
    gap: 2rem;
    flex-wrap: wrap;
    align-items: center;
    margin: 0 0 5rem;
  }
  .market-tables-detail button {
    padding: 0.6rem 2rem;
    border-radius: 2.4rem;
    font-size: 1.4rem;
    font-weight: 600;
    cursor: pointer;
    background-color: transparent;
        color: var(--site-primary-color);

  }
  
  .selected-tag{
    background-color: var(--site-primary-color) !important;
  color: var(--site-alt-text-color) !important;

  }
  .site-market-section .column-4 {
    text-align: right;
    align-self: center;
  }
  .site-market-section .column-4 a {
    text-decoration: underline;
  }
  .table-name a {
    display: flex;
    gap: 1rem;
    align-items: center;
    color: var(--site-text-color);
    line-height: 1;
  }
  .table-sub-name {
    font-size: 1.4rem;
    color: #777e90;
    text-transform: uppercase;
  }
  .table-name span {
    display: inline-block;
  }
  .market-table tbody tr {
    height: 9rem;
    vertical-align: middle;
    background-color: #28213b;
    border-bottom: 0.1rem solid rgba(255, 255, 255, 0.2);
  }
  .market-table tbody tr:nth-child(even) {
    background-color: #285266;
  }
  .market-table tbody tr:hover {
    background: rgba(55, 114, 255, 0.1);
  }
  table {
    border-collapse: collapse;
    border-spacing: 0;
    margin: 0;
  }
  .market-table td {
    padding: 0.5rem;
    font-weight: 700;
    font-size: 1.8rem;
  }
  .market-table thead th {
    font-size: var(--site-font-size-small);
    color: #777e90;
    padding: 0 0.5rem 1.5rem;
    text-align: left;
    border-bottom: 0.2rem solid rgba(255, 255, 255, 0.3);
  }
  .table-percentage-up,
  .table-graph-up {
    font-weight: 400 !important;
    color: #58bd7d;
  }
  .table-percentage-down,
  .table-graph-down {
    font-weight: 400 !important;
    color: #d33535;
  }
  .table-button a {
    padding: 0.8rem 3rem;
    border: 0.2rem solid var(--site-primary-color);
    border-radius: 2.4rem;
    font-size: 1.4rem;
    color: var(--site-text-color);
    font-weight: 600;
    cursor: pointer;
    transition: 0.5s ease-out;
  }
  .table-button a:hover {
    border-color: var(--site-secondary-color);
  }
  .table-button {
    text-align: center;
  }
  @media only screen and (max-width: 991px) {
    .market-tables-info {
      width: 100%;
      overflow-x: scroll;
      overflow-y: hidden;
      white-space: nowrap;
      scroll-snap-type: x mandatory;
    }
    .market-table td {
      padding: 1.5rem;
    }
  }
`

export default MarketUpdateStyle
