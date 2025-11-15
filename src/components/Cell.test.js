import React from "react";
import { render, fireEvent } from "@testing-library/react";
import Cell from "./Cell";

describe("Cell", () => {
  it("renders X value", () => {
    const { getByTestId } = render(
      <Cell value="X" onClick={() => {}} row={0} col={1} />
    );
    expect(getByTestId("cell")).toHaveTextContent("X");
  });

  it("renders O value", () => {
    const { getByTestId } = render(
      <Cell value="O" onClick={() => {}} row={2} col={2} />
    );
    expect(getByTestId("cell")).toHaveTextContent("O");
  });

  it("renders empty value", () => {
    const { getByTestId } = render(
      <Cell value={null} onClick={() => {}} row={1} col={0} />
    );
    expect(getByTestId("cell")).toHaveTextContent("");
  });

  it("calls onClick when clicked", () => {
    const handleClick = jest.fn();
    const { getByTestId } = render(
      <Cell value={null} onClick={handleClick} row={0} col={0} />
    );
    fireEvent.click(getByTestId("cell"));
    expect(handleClick).toHaveBeenCalled();
  });

  it("sets correct aria-label for X", () => {
    const { getByTestId } = render(
      <Cell value="X" onClick={() => {}} row={1} col={2} />
    );
    expect(getByTestId("cell")).toHaveAttribute(
      "aria-label",
      "Row 2 column 3: X"
    );
  });

  it("sets correct aria-label for empty", () => {
    const { getByTestId } = render(
      <Cell value={null} onClick={() => {}} row={2} col={0} />
    );
    expect(getByTestId("cell")).toHaveAttribute(
      "aria-label",
      "Row 3 column 1: empty"
    );
  });

  it("applies winning and focus classes", () => {
    const { getByTestId } = render(
      <Cell value="O" onClick={() => {}} isWinningCell isFocused row={0} col={0} />
    );
    const cell = getByTestId("cell");
    expect(cell.className).toMatch(/ttt-cell--win/);
    expect(cell.className).toMatch(/ttt-cell--focus/);
  });
});
