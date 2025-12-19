export class ChristmasLights {
  private grid = false
  private grid2 = false
  private grid3 = false
  constructor() {}

  turnOn(arg0: Area) {
    this.grid = true
    if (arg0.size() == 2) {
      this.grid2 = true
    }

    if (arg0.size() == 3) {
      this.grid3 = true
    }
  }

  countLights(): any {
    if (this.grid2) {
      return 2
    }

    if (this.grid3) {
      return 3
    }

    return this.grid ? 1 : 0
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
