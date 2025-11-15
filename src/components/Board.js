import React, { useRef } from "react";
import PropTypes from "prop-types";
import Cell from "./Cell";

// Helper to get row/col from index
function getRowCol(index) {
  return { row: Math.floor(index / 3), col: index % 3 };
}

export default function Board({
  board,
  onCellClick,
  winningLine = [],
  focusedIndex = 0,
  onCellKeyDown,
}) {
  const cellRefs = useRef([]);

  return (
    <div
      className="ttt-board"
      role="grid"
      aria-label="Tic Tac Toe board"
      tabIndex={-1}
    >
      {board.map((value, idx) => {
        const { row, col } = getRowCol(idx);
        return (
          <Cell
            key={idx}
            value={value}
            onClick={() => onCellClick(idx)}
            isWinningCell={winningLine.includes(idx)}
            isFocused={focusedIndex === idx}
            row={row}
            col={col}
            ref={el => (cellRefs.current[idx] = el)}
            onKeyDown={e => onCellKeyDown && onCellKeyDown(e, idx)}
            role="gridcell"
          />
        );
      })}
    </div>
  );
}

Board.propTypes = {
  board: PropTypes.arrayOf(PropTypes.oneOf(["X", "O", null])).isRequired,
  onCellClick: PropTypes.func.isRequired,
  winningLine: PropTypes.arrayOf(PropTypes.number),
  focusedIndex: PropTypes.number,
  onCellKeyDown: PropTypes.func,
};
