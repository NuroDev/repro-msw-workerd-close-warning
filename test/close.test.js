import { setupNetwork } from '@msw/cloudflare'
import { ws } from 'msw/ws'
import { afterAll, beforeAll, expect, it } from 'vitest'

const chat = ws.link('wss://chat.example.com/')
const network = setupNetwork()

beforeAll(() => {
  network.enable()
})

afterAll(() => {
  network.disable()
})

it('closes a mocked connection', async () => {
  network.use(
    chat.addEventListener('connection', ({ client }) => {
      client.send('hello')
      // This listener returns nothing, so it does not cause the warning.
      client.addEventListener('close', () => {})
    }),
  )

  const socket = new WebSocket('wss://chat.example.com/')
  const message = await new Promise((resolve) => {
    socket.addEventListener('message', (event) => resolve(event.data))
  })
  expect(message).toBe('hello')

  const closed = new Promise((resolve) => {
    socket.addEventListener('close', () => resolve())
  })
  socket.close(1000)
  await closed
})
