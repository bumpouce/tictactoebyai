import React from "react";
import { render, fireEvent } from "@testing-library/react";
import Board from "./Board";

describe("Board", () => {
  const baseBoard = [
    "X", null, "O",
    null, "X", null,
    null, null, "O"
  ];

  it("renders 9 cells with correct values", () => {
    const { getAllByTestId } = render(
      <Board board={baseBoard} onCellClick={() => {}} />
    );
    const cells = getAllByTestId("cell");
    expect(cells).toHaveLength(9);
    expect(cells[0]).toHaveTextContent("X");
    expect(cells[2]).toHaveTextContent("O");
    expect(cells[4]).toHaveTextContent("X");
    expect(cells[8]).toHaveTextContent("O");
  });

  it("calls onCellClick with correct index", () => {
    const handleClick = jest.fn();
    const { getAllByTestId } = render(
      <Board board={baseBoard} onCellClick={handleClick} />
    );
    fireEvent.click(getAllByTestId("cell")[1]);
    expect(handleClick).toHaveBeenCalledWith(1);
  });

  it("applies winningLine highlighting", () => {
    const { getAllByTestId } = render(
      <Board board={baseBoard} onCellClick={() => {}} winningLine={[0, 4, 8]} />
    );
    const cells = getAllByTestId("cell");
    expect(cells[0].className).toMatch(/ttt-cell--win/);
    expect(cells[4].className).toMatch(/ttt-cell--win/);
    expect(cells[8].className).toMatch(/ttt-cell--win/);
  });

  it("applies focus to the correct cell", () => {
    const { getAllByTestId } = render(
      <Board board={baseBoard} onCellClick={() => {}} focusedIndex={2} />
    );
    const cells = getAllByTestId("cell");
    expect(cells[2].className).toMatch(/ttt-cell--focus/);
  });

  it("handles keyboard events on cells", () => {
    const handleKeyDown = jest.fn();
    const { getAllByTestId } = render(
      <Board board={baseBoard} onCellClick={() => {}} onCellKeyDown={handleKeyDown} />
    );
    const cells = getAllByTestId("cell");
    fireEvent.keyDown(cells[0], { key: "ArrowRight" });
    expect(handleKeyDown).toHaveBeenCalledWith(expect.any(Object), 0);
  });

  it("has role=grid and gridcell on cells", () => {
    const { container, getAllByTestId } = render(
      <Board board={baseBoard} onCellClick={() => {}} />
    );
    expect(container.firstChild).toHaveAttribute("role", "grid");
    getAllByTestId("cell").forEach(cell => {
      expect(cell).toHaveAttribute("role", "gridcell");
    });
  });
});
