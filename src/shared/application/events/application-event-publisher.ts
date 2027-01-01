import { ApplicationEvent } from './application-event';

export interface ApplicationEventPublisher {
  publish(event: ApplicationEvent): Promise<void>;
}
export const APPLICATION_EVENT_PUBLISHER =
  Symbol('APPLICATION_EVENT_PUBLISHER');