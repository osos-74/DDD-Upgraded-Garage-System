    export abstract class DomainEvent {
  /** When the event occurred. */
  readonly occurredAt: Date = new Date();

  /** The aggregate id this event is about. */
  abstract readonly aggregateId: string;
}
