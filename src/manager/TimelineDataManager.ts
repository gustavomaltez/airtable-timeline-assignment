import { type Lane } from "../data/lanes";
import { database } from "../database/localstorage";

class _TimelineDataManager {
  private static _instance: _TimelineDataManager;

  public static get instance() {
    if (!this._instance) {
      this._instance = new _TimelineDataManager();
    }
    return this._instance;
  }

  // ---------------------------------------------------------------------------

  constructor() {
    this.emit = this.emit.bind(this);
    this.updateLane = this.updateLane.bind(this);
  }

  // ---------------------------------------------------------------------------

  private events: Record<Event, EventCallback[]> = {
    "timeline-data-updated": [],
  };

  // ---------------------------------------------------------------------------

  public on(event: Event, callback: EventCallback) {
    this.events[event].push(callback);
    return () => {
      this.events[event] = this.events[event].filter((cb) => cb !== callback);
    };
  }

  private emit(event: Event) {
    for (const callback of this.events[event]) {
      callback();
    }
  }

  // ---------------------------------------------------------------------------

  public lanes: Lane[] = database.getLanes();

  // ---------------------------------------------------------------------------

  public updateLane(lane: Lane) {
    const index = this.lanes.findIndex((l) => l.id === lane.id);
    if (index !== -1) {
      this.lanes[index] = lane;
      database.saveLanes(this.lanes);
      this.emit("timeline-data-updated");
    } else {
      console.warn(`Unable to update lane. Lane with id ${lane.id} not found.`);
    }
  }
}

// -----------------------------------------------------------------------------

type Event = "timeline-data-updated";
type EventCallback = () => void;

export const TimelineDataManager = _TimelineDataManager.instance;
