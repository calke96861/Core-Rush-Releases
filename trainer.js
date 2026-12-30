(() => {
  const lesson = document.querySelector('.lesson')
  const moves = [...lesson.querySelectorAll('.move')]
  const cycle = document.querySelector('#cycle')
  const motion = matchMedia('(prefers-reduced-motion: reduce)')
  let timer
  function select(move) {
    lesson.dataset.move = move.dataset.key
    for (const item of moves) item.setAttribute('aria-pressed', String(move === item))
    document.querySelector('#response').textContent = move.querySelector('b').textContent
  }
  function stop() {
    clearInterval(timer)
    timer = null
    cycle.textContent = 'Play demo'
  }
  for (const move of moves) move.onclick = () => { stop(); select(move) }
  cycle.hidden = false
  cycle.onclick = () => {
    if (timer || motion.matches) return stop()
    let index = 0
    select(moves[index])
    cycle.textContent = 'Stop demo'
    timer = setInterval(() => {
      select(moves[++index])
      if (index === moves.length - 1) stop()
    }, 1800)
  }
  motion.addEventListener('change', stop)
  document.addEventListener('visibilitychange', () => { if (document.hidden) stop() })
})()
