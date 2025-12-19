import { describe, expect, it } from "vitest"
import { Area, ChristmasLights, Point } from "./main.js"

describe("Default test", () => {
  it("starts with 0 lights on", () => {
    const grid = new ChristmasLights()

    const ammount = grid.countLights()

    expect(ammount).toEqual(0)
  })

  it("should turn on 0,0", () => {
    const grid = new ChristmasLights()

    grid.turnOn(Area.from(Point.at(0, 0)).to(Point.at(0, 0)))

    expect(grid.countLights()).toEqual(1)
  })

  it("should turn on 0,0", () => {
    const grid = new ChristmasLights()

    grid.turnOn(Area.from(Point.at(0, 0)).to(Point.at(0, 1)))

    expect(grid.countLights()).toEqual(2)
  })

  it("should turn on 0,0", () => {
    const grid = new ChristmasLights()

    grid.turnOn(Area.from(Point.at(0, 0)).to(Point.at(0, 2)))

    expect(grid.countLights()).toEqual(3)
  })

  it("should turn on 1000", () => {
    const grid = new ChristmasLights()

    grid.turnOn(Area.from(Point.at(0, 0)).to(Point.at(0, 999)))

    expect(grid.countLights()).toEqual(1000)
  })

  it("should turn on 1", () => {
    const grid = new ChristmasLights()

    grid.turnOn(Area.from(Point.at(0, 0)).to(Point.at(1, 0)))

    expect(grid.countLights()).toEqual(2)
  })

  it("should turn on 1xxx", () => {
    const grid = new ChristmasLights()

    grid.turnOn(Area.from(Point.at(1, 1)).to(Point.at(1, 1)))

    expect(grid.countLights()).toEqual(1)
  })
})

describe("Area", () => {
  it("the size of the area to be 1 ", () => {
    const area = Area.from(Point.at(0, 0)).to(Point.at(0, 0))

    const size = area.size()

    expect(size).toBe(1)
  })

  it("the size of the area to be 4", () => {
    const area = Area.from(Point.at(0, 0)).to(Point.at(1, 1))

    const size = area.size()

    expect(size).toBe(4)
  })

  it("the size of the area to be 1", () => {
    const area = Area.from(Point.at(1, 1)).to(Point.at(1, 1))

    const size = area.size()

    expect(size).toBe(1)
  })
})
