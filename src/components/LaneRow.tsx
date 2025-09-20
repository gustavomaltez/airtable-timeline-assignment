import { useMemo, useState } from "react";
import { type Lane } from "../data/lanes";
import { calculateLaneDurationInDays } from "../helpers/lanes";
import { TimelineDataManager } from "../manager/TimelineDataManager";

export function LaneRow(
  { lanes, days, columnWidth }: Props
) {
  const [editValue, setEditValue] = useState('');
  const [editingLane, setEditingLane] = useState<string | null>(null);
  
  const cells = useMemo(() => getRowCells({ lanes, days }), [lanes, days]);

  function handleCellClick(lane: Lane) {
    setEditingLane(lane.id);
    setEditValue(lane.name);
  }

  function handleSave() {
    if (editingLane) {
      const lane = TimelineDataManager.lanes.find(l => l.id === editingLane);
      if (lane) {
        TimelineDataManager.updateLane({ ...lane, name: editValue });
      }
    }
    setEditingLane(null);
    setEditValue('');
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === 'Enter') {
      handleSave();
    } else if (e.key === 'Escape') {
      setEditingLane(null);
      setEditValue('');
    }
  }

  return (
    <tr>
      {cells.map(cell => {
        if (cell.type === 'empty') {
          return (
            <td 
              key={cell.key} 
              className="border border-gray-300 p-2 h-16 align-middle"
              style={{ width: `${columnWidth}px`, minWidth: `${columnWidth}px` }}
            />
          );
        }

        return (
          <td
            key={cell.key}
            colSpan={cell.span}
            className="border border-gray-300 p-2 h-16 align-middle text-white text-center font-medium rounded-md shadow-sm cursor-pointer hover:opacity-90 transition-opacity"
            style={{ 
              backgroundColor: `#${cell.lane.color}`,
              width: `${columnWidth * cell.span}px`, 
              minWidth: `${columnWidth * cell.span}px` 
            }}
            onClick={() => handleCellClick(cell.lane)}
          >
            <div className="flex flex-col justify-center h-full">
              {editingLane === cell.lane.id ? (
                <input
                  type="text"
                  value={editValue}
                  onChange={(e) => setEditValue(e.target.value)}
                  onKeyDown={handleKeyDown}
                  onBlur={handleSave}
                  className="font-bold text-sm mb-1 bg-transparent border border-white/50 rounded px-2 py-1 text-center text-white placeholder-white/70"
                  autoFocus
                />
              ) : (
                <div className="font-bold text-sm mb-1">{cell.lane.name}</div>
              )}
              <div className="text-xs opacity-90">
                {cell.lane.start === cell.lane.end 
                  ? `📅 ${cell.lane.start}`
                  : `📅 ${cell.lane.start} → ${cell.lane.end}`
                }
              </div>
            </div>
          </td>
        );
      })}
    </tr>
  );
}

// -----------------------------------------------------------------------------

type Props = {
  lanes: Lane[];
  days: string[];
  columnWidth: number;
};

type GetRowCellsParams = {
  lanes: Lane[];
  days: string[];
};

type Cell = {
  type: 'item';
  key: string;
  span: number;
  lane: Lane;
} | {
  type: 'empty';
  key: string;
};

// -----------------------------------------------------------------------------

/**
 * For the given lanes and days, generates the cells for a timeline row.
 * - It creates 'item' cells for each lane with the appropriate colspan based on the lane's duration.
 * - It fills in 'empty' cells for days without any lanes.
 * - It ensures that the total number of cells matches the number of days.
 * @returns An array of cells representing the row
 */
function getRowCells({ lanes, days }: GetRowCellsParams): Cell[] {
  const cells: Cell[] = [];
  let currentDayIndex = 0;

  for (const lane of lanes) {
    const itemStartIndex = days.indexOf(lane.start);
    const colspan = calculateLaneDurationInDays(lane);

    while (currentDayIndex < itemStartIndex) {
      cells.push({
        type: 'empty',
        key: `empty-${currentDayIndex}`,
      });
      currentDayIndex++;
    }

    cells.push({
      type: 'item',
      key: lane.id.toString(),
      span: colspan,
      lane: lane,
    });

    currentDayIndex += colspan;
  }

  while (currentDayIndex < days.length) {
    cells.push({
      type: 'empty',
      key: `empty-${currentDayIndex}`,
    });
    currentDayIndex++;
  }

  return cells;
}