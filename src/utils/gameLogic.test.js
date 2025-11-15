import { checkWinner, isDraw } from './gameLogic';

describe('checkWinner', () => {
  it('detects row wins', () => {
    expect(checkWinner(['X','X','X',null,null,null,null,null,null])).toEqual({ winner: 'X', line: [0,1,2] });
    expect(checkWinner([null,null,null,'O','O','O',null,null,null])).toEqual({ winner: 'O', line: [3,4,5] });
  });
  it('detects column wins', () => {
    expect(checkWinner(['X',null,null,'X',null,null,'X',null,null])).toEqual({ winner: 'X', line: [0,3,6] });
    expect(checkWinner([null,'O',null,null,'O',null,null,'O',null])).toEqual({ winner: 'O', line: [1,4,7] });
  });
  it('detects diagonal wins', () => {
    expect(checkWinner(['X',null,null,null,'X',null,null,null,'X'])).toEqual({ winner: 'X', line: [0,4,8] });
    expect(checkWinner([null,null,'O',null,'O',null,'O',null,null])).toEqual({ winner: 'O', line: [2,4,6] });
  });
  it('returns null for no winner', () => {
    expect(checkWinner(['X','O','X','O','X','O','O','X','O'])).toEqual({ winner: null, line: null });
    expect(checkWinner([null,null,null,null,null,null,null,null,null])).toEqual({ winner: null, line: null });
  });
});

describe('isDraw', () => {
  it('detects a draw', () => {
    expect(isDraw(['X','O','X','O','X','O','O','X','O'])).toBe(true);
  });
  it('returns false if board is not full', () => {
    expect(isDraw(['X','O','X',null,'X','O','O','X','O'])).toBe(false);
  });
  it('returns false if there is a winner', () => {
    expect(isDraw(['X','X','X',null,'O','O',null,null,null])).toBe(false);
  });
});
