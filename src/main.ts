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
  static from(start: Point) {
    return {
      to: (end: Point) => {
        return new Area()
      },
    }
  }

  size() {
    return 1
  }

}

export class Point {
  static at(arg0: number, arg1: number): any {}
}
