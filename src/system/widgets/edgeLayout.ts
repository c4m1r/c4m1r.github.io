export type EdgeSide = 'left' | 'right';
export interface EdgeWidget { id: string; width: number; height: number; preset: string; }
export const EDGE_GAP = 10;
export const EDGE_MARGIN = 8;
/** Pack complete columns against the selected edge, using actual preset widths. */
export function packEdgeWidgets(items: readonly EdgeWidget[], width: number, requestedColumns: number, side: EdgeSide) {
  const available = Math.max(1, width - EDGE_MARGIN * 2);
  const result: Record<string, { x: number; y: number; preset: string }> = {};
  if (!items.length) return result;
  const columns: Array<{ width: number; bottom: number; items: EdgeWidget[] }> = [];
  const limit = Math.max(1, Math.min(requestedColumns, items.length));
  for (const item of items) {
    const size = { ...item, width: Math.min(item.width, available) };
    const candidates = columns.map((column, index) => ({
      index, bottom: column.bottom, total: columns.reduce((sum, c, i) => sum + (i === index ? Math.max(c.width, size.width) : c.width), 0) + EDGE_GAP * Math.max(0, columns.length - 1),
    })).filter(candidate => candidate.total <= available);
    const newTotal = columns.reduce((sum, c) => sum + c.width, 0) + size.width + EDGE_GAP * columns.length;
    let target = candidates.sort((a, b) => a.bottom - b.bottom || a.index - b.index)[0]?.index;
    if (columns.length < limit && newTotal <= available) target = columns.length;
    if (target === undefined) {
      // A wider preset can require collapsing the existing columns to one.
      return packEdgeWidgets(items, width, 1, side);
    }
    if (!columns[target]) columns[target] = { width: 0, bottom: EDGE_MARGIN, items: [] };
    const col = columns[target];
    col.width = Math.max(col.width, size.width);
    col.bottom += size.height + EDGE_GAP;
    col.items.push(size);
  }
  let offset = EDGE_MARGIN;
  for (const col of columns) {
    let y = EDGE_MARGIN;
    for (const item of col.items) {
      const x = side === 'right' ? width - offset - item.width : offset;
      result[item.id] = { x: Math.max(0, x), y, preset: item.preset };
      y += item.height + EDGE_GAP;
    }
    offset += col.width + EDGE_GAP;
  }
  return result;
}
