import React, { memo } from "react"
import { styled } from "@mui/material/styles"
import ArrowForwardIosSharpIcon from "@mui/icons-material/ArrowForwardIosSharp"
import MuiAccordion from "@mui/material/Accordion"
import MuiAccordionSummary from "@mui/material/AccordionSummary"
import MuiAccordionDetails from "@mui/material/AccordionDetails"
import Typography from "@mui/material/Typography"
import { IoIosArrowDown } from "react-icons/io"

const Accordion = styled(props => (
  <MuiAccordion disableGutters elevation={0} square {...props} />
))(({ theme }) => ({
  border: `1px solid ${theme.palette.divider}`,
  "&:not(:last-child)": {
    borderBottom: 0,
  },
  "&::before": {
    display: "none",
  },
}))

const AccordionSummary = styled(props => (
  <MuiAccordionSummary
    {...props}
  />
))(({ theme }) => ({
  backgroundColor:
    theme.palette.mode === "dark"
      ? "rgba(255, 255, 255, .05)"
      : "rgba(0, 0, 0, .03)",
  flexDirection: "row-reverse",
  "& .MuiAccordionSummary-expandIconWrapper.Mui-expanded": {
    transform: "rotate(90deg)",
  },
  "& .MuiAccordionSummary-content": {
    marginLeft: theme.spacing(1),
  },
}))

const AccordionDetails = styled(MuiAccordionDetails)(({ theme }) => ({
  padding: theme.spacing(2),
}))

function AccordianItem({expanded, handleChange, panel, title, content, openingIcon, closingIcon}) {
  return (
    <Accordion
      className="accordian-item"
      expanded={expanded === panel}
     
      onChange={()=>{
        handleChange(panel);
      }}
    >
      <AccordionSummary
        aria-controls="panel1d-content"
        id="panel1d-header"
        className="accordian-title"
      >
        <div className="title-content">
          {title}
        </div>
        <span
          className={`accordian-title-icon-wrapper ${
            expanded == panel && "accordian-title-icon-expanded"
          }`}
        >
          {expanded == panel && openingIcon}
          {expanded != panel && closingIcon}
        </span>
      </AccordionSummary>
      <AccordionDetails className="accordian-content">
        {content}
      </AccordionDetails>
    </Accordion>
  )
}

export default AccordianItem
