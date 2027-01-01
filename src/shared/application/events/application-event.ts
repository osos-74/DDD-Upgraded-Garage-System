export abstract class ApplicationEvent {
  abstract readonly eventName: string;
  readonly occurredAt = new Date();
}