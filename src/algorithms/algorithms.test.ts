import { describe, expect, it } from "vitest";
import { cellInterface } from "../interfaces/index.ts";
import { getShortestPathCells, resetTraversalState } from "../utilities/index.ts";
import { BFS } from "./BFS.ts";
import { DFS } from "./DFS.ts";
import { Dijkstra } from "./Dijkstra.ts";

const createGrid = (rows = 3, columns = 3): cellInterface[][] =>
  Array.from({ length: rows }, (_, row) =>
    Array.from({ length: columns }, (_, col) => ({
      cellNumber: row * columns + col,
      row,
      col,
      isVisited: false,
      isWall: false,
      isStartPoint: row === 0 && col === 0,
      isEndPoint: row === rows - 1 && col === columns - 1,
      distance: row === 0 && col === 0 ? 0 : Infinity,
      previousCell: null,
      isTarget: false,
    }))
  );

describe.each([
  ["BFS", BFS],
  ["DFS", DFS],
  ["Dijkstra", Dijkstra],
] as const)("%s", (_name, search) => {
  it("finds a valid route around a wall", () => {
    const grid = createGrid();
    grid[0][1].isWall = true;

    const [visited] = search(grid, grid[0][0], grid[2][2]) ?? [[], 0];
    const path = getShortestPathCells(grid[2][2]);

    expect(visited[visited.length - 1]?.isTarget).toBe(true);
    expect(path[0].cellNumber).toBe(grid[0][0].cellNumber);
    expect(path[path.length - 1]?.cellNumber).toBe(grid[2][2].cellNumber);
    expect(path.some((cell) => cell.isWall)).toBe(false);
  });
});

describe("BFS", () => {
  it("returns a shortest path on an unweighted grid", () => {
    const grid = createGrid();

    BFS(grid, grid[0][0], grid[2][2]);

    expect(getShortestPathCells(grid[2][2])).toHaveLength(5);
  });
});

describe("resetTraversalState", () => {
  it("clears traversal metadata while preserving the board layout", () => {
    const grid = createGrid();
    grid[1][1].isWall = true;
    grid[2][2].isVisited = true;
    grid[2][2].previousCell = grid[1][2];
    grid[2][2].isTarget = true;

    const reset = resetTraversalState(grid);

    expect(reset).not.toBe(grid);
    expect(reset[1][1].isWall).toBe(true);
    expect(reset[2][2]).toMatchObject({
      isVisited: false,
      previousCell: null,
      isTarget: false,
      distance: Infinity,
    });
    expect(reset[0][0].distance).toBe(0);
  });
});
