export class ChristmasLights {
  private grid: boolean[][] = new Array(1000).fill(null).map(() => new Array(1000).fill(false))

  constructor() {}

  turnOn(area: Area) {
    for (let i = area.start.y; i < area.end.y + 1; i++) {
      for (let j = area.start.x; j < area.end.x + 1; j++) {
        this.grid[j][i] = true
      }
    }
  }

  countLights(): any {
    return this.grid.map((row) => row.reduce((a, c) => a + (c ? 1 : 0), 0)).reduce((a, c) => a + c, 0)
  } 
}

export class Area {
  constructor(
    public start: Point,
    public end: Point,
  ) {}

  static from(start: Point) {
    return {
      to: (end: Point) => {
        return new Area(start, end)
      },
    }
  }

  size() {
    return (Math.abs(this.end.x - this.start.x) + 1) * (Math.abs(this.end.y - this.start.y) + 1)
  }
}

export class Point {
  constructor(
    public x: number,
    public y: number,
  ) {}

  static at(x: number, y: number): Point {
    return new Point(x, y)
  }
}
