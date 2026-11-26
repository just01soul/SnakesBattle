import type { Ref } from 'vue'
import type { GameState } from './types'
import { moveSnake, checkCollision } from './snake'

export function useGameLoop(game: Ref<GameState>, gridSize: number) {
  let timerId: ReturnType<typeof setInterval> | null = null

  function tick() {
    if (game.value.isGameOver) { stop(); return }

    game.value = moveSnake(game.value)

    if (checkCollision(game.value, gridSize)) {
      game.value.isGameOver = true
      stop()
    }
  }

  function start() {
    stop()
    timerId = setInterval(tick, 150)
  }

  function stop() {
    if (timerId !== null) { clearInterval(timerId); timerId = null }
  }

  return { start, stop }
}
ПШЕ 
