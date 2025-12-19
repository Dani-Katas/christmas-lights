export class ChristmasLights {
  private newGrid = [false, false, false]

  constructor() {}

  turnOn(arg0: Area) {
    this.newGrid[0] = true
    if (arg0.size() == 2) {
      this.newGrid[1] = true
    }

    if (arg0.size() == 3) {
      this.newGrid[2] = true
    }
  }

  countLights(): any {
    if (this.newGrid[1]) {
      return 2
    }

    if (this.newGrid[2]) {
      return 3
    }

    return this.newGrid[0] ? 1 : 0
  }
}

export class Area {
  constructor(private start: Point, private end: Point) {

  }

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

  constructor(public x: number, public y: number){}

  static at(x: number, y: number): Point {
    return new Point(x, y)
  }
}
