import { Module } from '@nestjs/common';

import { APPLICATION_EVENT_PUBLISHER } from
  '../../application/events/application-event-publisher';

import { EventEmitterApplicationEventPublisher } from
  './event-emitter-application-event-publisher';

@Module({
  providers: [
    {
      provide: APPLICATION_EVENT_PUBLISHER,
      useClass: EventEmitterApplicationEventPublisher,
    },
  ],
  exports: [APPLICATION_EVENT_PUBLISHER],
})
export class ApplicationEventsModule {}