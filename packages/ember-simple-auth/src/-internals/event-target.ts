export type EventListener<Events, Event extends keyof Events> = (event: Events[Event]) => void;

type ValueIsEvent<T> = {
  [key in keyof T]: CustomEvent;
};

/**
 * This module exists to act as a 'shim' between Native EventTarget API, which unfortunately can't be used due to Fastboot's node environment not providing it.
 *
 * It more-or-less implements the same API as an EventTarget would have.
 */
export default class EsaEventTarget<Events extends ValueIsEvent<Events>> {
  _listeners = new Map<string, Set<(event: any) => void>>();

  addEventListener<Event extends keyof Events & string>(
    event: Event,
    cb: EventListener<Events, Event>
  ) {
    const listeners = this._listeners.get(event) ?? new Set();
    this._listeners.set(event, listeners.add(cb));
  }

  removeEventListener<Event extends keyof Events & string>(
    event: Event,
    cb: EventListener<Events, Event>
  ) {
    this._listeners.get(event)?.delete(cb);
  }

  dispatchEvent<Event extends keyof Events & string>(event: Event, value: Events[Event]['detail']) {
    // The newest listener runs first, like it did with Ember's Evented mixin.
    const listeners = [...(this._listeners.get(event) ?? [])].reverse();
    listeners.forEach(listener => listener({ detail: value }));
  }
}
