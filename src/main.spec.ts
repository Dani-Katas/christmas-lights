import { describe, expect, it } from "vitest"
import { Area, ChristmasLights, Point } from "./main.js"

describe("Default test", () => {
  it("should have 0 lights on", () => {
    const grid = new ChristmasLights(5, 5)

    const ammount = grid.countLights()

    expect(ammount).toEqual(0)
  })

  it("should turn on 0,0", () => {
    const grid = new ChristmasLights(5, 5)

    grid.turnOn(Area.from(Point.at(0, 0)).to(Point.at(0, 0)))

    expect(grid.countLights()).toEqual(1)
  })
})
