import { cellInterface } from "../interfaces/index.ts";

// Go until you hit a wall - Change direction as soon as you hit a wall
export const DFS = (
  grid: cellInterface[][],
  startCell: cellInterface,
  endCell: cellInterface
): [cellInterface[], number] => {
  const startTime = Date.now();
  let endTime;
  const unvisitedCellsStack: cellInterface[] = [startCell]; //LIFO
  const visitedCells: cellInterface[] = [];
  const queuedCells = new Set<number>([startCell.cellNumber]);

  startCell.isVisited = true;

  while (unvisitedCellsStack.length > 0) {
    const currentCell = unvisitedCellsStack.pop();

    if (!currentCell) {
      endTime = Date.now();
      return [visitedCells, endTime - startTime];
    }

    const { col, row, cellNumber } = currentCell;

    visitedCells.push(currentCell);

    if (cellNumber === endCell.cellNumber) {
      currentCell.isTarget = true;
      endTime = Date.now();
      return [visitedCells, endTime - startTime];
    }

    if (
      // right
      col + 1 < grid[0].length &&
      !grid[row][col + 1].isWall &&
      !queuedCells.has(grid[row][col + 1].cellNumber)
    ) {
      const neighbor = grid[row][col + 1];
      neighbor.previousCell = currentCell;
      neighbor.isVisited = true;
      queuedCells.add(neighbor.cellNumber);
      unvisitedCellsStack.push(neighbor);
    }

    if (
      //top
      row - 1 >= 0 &&
      !grid[row - 1][col].isWall &&
      !queuedCells.has(grid[row - 1][col].cellNumber)
    ) {
      const neighbor = grid[row - 1][col];
      neighbor.previousCell = currentCell;
      neighbor.isVisited = true;
      queuedCells.add(neighbor.cellNumber);
      unvisitedCellsStack.push(neighbor);
    }

    if (
      // bottom
      row + 1 < grid.length &&
      !grid[row + 1][col].isWall &&
      !queuedCells.has(grid[row + 1][col].cellNumber)
    ) {
      const neighbor = grid[row + 1][col];
      neighbor.previousCell = currentCell;
      neighbor.isVisited = true;
      queuedCells.add(neighbor.cellNumber);
      unvisitedCellsStack.push(neighbor);
    }

    if (
      //left
      col - 1 >= 0 &&
      !grid[row][col - 1].isWall &&
      !queuedCells.has(grid[row][col - 1].cellNumber)
    ) {
      const neighbor = grid[row][col - 1];
      neighbor.previousCell = currentCell;
      neighbor.isVisited = true;
      queuedCells.add(neighbor.cellNumber);
      unvisitedCellsStack.push(neighbor);
    }
  }
  endTime = Date.now();
  return [visitedCells, endTime - startTime];
};
