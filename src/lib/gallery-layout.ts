/**
 * Column class and minimum height for each gallery cover, newest first. The
 * first cover is large, up to three stand beside it, and every row is full
 * whatever the count.
 */
export function galleryLayout(count: number): [string, number][] {
  if (count === 0) return []
  if (count === 1) return [["c12", 520]]
  const side = Math.min(count - 1, 3)
  const cells: [string, number][] = [
    [count === 2 ? "c8" : `c8 lead${side}`, 640],
  ]
  // Side covers share the height of the large one, less the 12px gaps.
  for (let i = 0; i < side; i++) cells.push(["c4", [640, 314, 205][side - 1]])
  const rest = count - 1 - side
  if (rest === 1) return [...cells, ["c12", 400]]
  // Rows hold three (c4) or two (c6). A remainder of 1 needs two rows of two, a
  // remainder of 2 needs one, so no row ends with a gap.
  const pairs = [0, 2, 1][rest % 3]
  for (let i = 0; i < rest - 2 * pairs; i++) cells.push(["c4", 300])
  for (let i = 0; i < 2 * pairs; i++) cells.push(["c6", 340])
  return cells
}
