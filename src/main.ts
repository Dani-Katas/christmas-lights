export class ChristmasLights {
  turnOn(arg0: Area) {
    this.grid = true
  }
  countLights(): any {
    return this.grid ?  1 :  0
  }
  private grid = false
  constructor(
    private rows: Number,
    private columns: Number,
  ) {}
}

export class Area {
  static from(start: Point) {
    return {
      to: (end: Point) => {
        return new Area()
      },
    }
  }
}

export class Point {
  static at(arg0: number, arg1: number): any {}
}
