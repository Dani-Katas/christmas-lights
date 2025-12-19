import { describe, expect, it } from "vitest"
import { Grid } from "./main.js"

describe("Default test", () => {
  it("should have 0 lights on", () => {
    const grid = new Grid(5, 5)
    expect(grid.countLights()).toEqual(0)
  })
})
