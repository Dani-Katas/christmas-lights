export class ChristmasLights {
  private grid = false
  private grid2 = false
  constructor() {}

  turnOn(arg0: Area) {
    this.grid = true
    if (arg0.size() == 2) {
      this.grid2 = true
    }
  }

  countLights(): any {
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
    return (this.end.x + 1) * (this.end.y + 1)
  }

}

export class Point {

  constructor(public x: number, public y: number){}

  static at(x: number, y: number): Point {
    return new Point(x, y)
  }
}
