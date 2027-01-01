// import { Injectable } from '@nestjs/common';
// import { EventEmitter2 } from '@nestjs/event-emitter';

// import { ApplicationEvent } from
//   '../../application/events/application-event';
// import { ApplicationEventPublisher } from
//   '../../application/events/application-event-publisher';

// @Injectable()
// export class EventEmitterApplicationEventPublisher
//   implements ApplicationEventPublisher
// {
//   constructor(
//     private readonly eventEmitter: EventEmitter2,
//   ) {}

//   async publish(event: ApplicationEvent): Promise<void> {
//     await this.eventEmitter.emitAsync(
//       event.eventName,
//       event,
//     );
//   }
// }
import { Injectable } from '@nestjs/common';
import { EventEmitter2 } from '@nestjs/event-emitter';

import { ApplicationEvent } from
  '../../application/events/application-event';
import { ApplicationEventPublisher } from
  '../../application/events/application-event-publisher';

@Injectable()
export class EventEmitterApplicationEventPublisher
  implements ApplicationEventPublisher
{
  constructor(
    private readonly eventEmitter: EventEmitter2,
  ) {}

  async publish(event: ApplicationEvent): Promise<void> {
    const listeners = this.eventEmitter.listeners(
      event.eventName,
    );
    console.log("listeners: ",listeners)
    const results = await Promise.allSettled(
      listeners.map(listener => listener(event)),
    );
    console.log("results: ",results)

    const failures = results.filter(
      (result): result is PromiseRejectedResult =>
        result.status === 'rejected',
    );

    if (failures.length > 0) {
      throw new AggregateError(
        failures.map(failure => failure.reason),
        `Failed to handle event: ${event.eventName}`,
      );
    }
  }
}