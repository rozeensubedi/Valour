import { Link } from "gatsby"
import React from "react"
import { FaRegStar } from "react-icons/fa"
import { socialIcons } from "../../../../common/data/social-icons"

function TableItem({
  number,
  coinName,
  coinLink,
  coinIcon,
  coinSubName,
  lastPrice,
  percentage,
  marketCap,
  graph,
}) {
  const Icon = socialIcons[coinIcon.icon];
  return (
    <tr>
      <td className="table-icons">
        <FaRegStar aria-label="Favorite" />
      </td>
      <td className="table-number">{number}</td>
      <td className="table-name">
        <a href={coinLink} aria-label={`Trade ${coinName}`}>
          <span className="table-name-icon"><Icon color={coinIcon.color} size={coinIcon.size}/></span>
          <span className="table-main-name">{coinName}</span>
          <span className="table-sub-name">{coinSubName}</span>
        </a>
      </td>
      <td className="tabel-price">{lastPrice}</td>
      <td
        className={
          percentage.charAt(0) === "+"
            ? "table-percentage-up"
            : "table-percentage-down"
        }
      >
        {percentage}
      </td>
      <td className="table-cap">{marketCap}</td>
      <td
        className={
          percentage.startsWith(0) === "+"
            ? "table-graph-up"
            : "table-graph-down"
        }
      >
        <img src={graph.images.fallback.src} alt="graph placeholder" />
      </td>
      <td className="table-button">
        <Link to="/" className="button button-transparent">
          Trade
        </Link>
      </td>
    </tr>
  )
}

export default TableItem
