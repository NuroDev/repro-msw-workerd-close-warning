# msw: async WebSocket `close` listener warns in workerd

```sh
pnpm install
pnpm test
```

The test passes, but workerd prints this when the mocked connection closes:

```
console warning; message = An event handler returned a promise that will be ignored. Event handlers should not have a return value and should not be async functions.
```

The listener is `handleClose` in msw's `WebSocketClientManager.addConnection()` (`src/ws/websocket-client-manager.ts`). It is an `async` function, and `@msw/cloudflare` attaches it to a native workerd `WebSocket`.
