import React from "react";
import PropTypes from "prop-types";
// import "./Cell.css";

function getAriaLabel(value, row, col) {
  if (value) return `Row ${row + 1} column ${col + 1}: ${value}`;
  return `Row ${row + 1} column ${col + 1}: empty`;
}

export default function Cell({
  value,
  onClick,
  isWinningCell = false,
  isFocused = false,
  row,
  col,
  ...props
}) {
  return (
    <button
      className={`ttt-cell${isWinningCell ? " ttt-cell--win" : ""}${isFocused ? " ttt-cell--focus" : ""}`}
      aria-label={getAriaLabel(value, row, col)}
      aria-pressed={!!value}
      tabIndex={isFocused ? 0 : -1}
      onClick={onClick}
      data-testid="cell"
      {...props}
    >
      {value}
    </button>
  );
}

Cell.propTypes = {
  value: PropTypes.oneOf(["X", "O", null]),
  onClick: PropTypes.func.isRequired,
  isWinningCell: PropTypes.bool,
  isFocused: PropTypes.bool,
  row: PropTypes.number.isRequired,
  col: PropTypes.number.isRequired,
};
