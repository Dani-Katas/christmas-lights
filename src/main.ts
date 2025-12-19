export class ChristmasLights {
  private newGrid: boolean[] = []

  constructor() {}

  turnOn(area: Area) {
    for (let i = 0; i < area.size(); i++) {
      this.newGrid[i] = true
    }
  }

  countLights(): any {
    return this.newGrid.reduce((a, c) => a + (c ? 1 : 0), 0)
  }
}

export class Area {
  constructor(
    private start: Point,
    private end: Point,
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
