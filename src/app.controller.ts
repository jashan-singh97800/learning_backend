import { Controller, Get } from '@nestjs/common';

@Controller()
export class AppController {
  /**
   * Lightweight, unauthenticated, no-DB endpoint.
   * Used by uptime pingers to keep the Render instance warm and by the
   * frontend to start waking the server as soon as the page loads.
   */
  @Get('health')
  health() {
    return { status: 'ok', time: new Date().toISOString() };
  }
}
