import { describe, expect, it } from "vitest"
import { Grid } from "./main.js"

describe("Default test", () => {
  it("should have 0 lights on", () => {
    const grid = new Grid(5, 5)

    const ammount = grid.countLights()

    expect(ammount).toEqual(0)
  })
})
