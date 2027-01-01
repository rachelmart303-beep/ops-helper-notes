import test from "node:test"
import assert from "node:assert/strict"

function last(items) {
  return items[items.length]
}

test("returns the final item", () => {
  assert.equal(last(["a", "b"]), "b")
})
