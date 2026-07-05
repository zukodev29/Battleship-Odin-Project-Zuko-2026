const domController = {
  renderBoard(containerId, gameboard, isEnemy = false) {
    const container = document.getElementById(containerId);
    if (!container) return;

    container.innerHTML = '';

    for (let y = 0; y < gameboard.size; y += 1) {
      for (let x = 0; x < gameboard.size; x += 1) {
        const cell = document.createElement('div');
        cell.classList.add('cell');
        cell.dataset.x = x;
        cell.dataset.y = y;

        if (!isEnemy && gameboard.grid[y][x] !== null) {
          cell.classList.add('has-ship');
        }

        container.append(cell);
      }
    }
  },

  updateCell(containerId, x, y, result) {
    const container = document.getElementById(containerId);
    if (!container) return;

    const cell = container.querySelector(`[data-x="${x}"][data-y="${y}"]`);
    if (!cell) return;

    if (result === 'attack hit') cell.classList.add('hit');
    if (result === 'attack missed') cell.classList.add('miss');
  },

  updateStatus(message) {
    const statusElement = document.getElementById('status-msg');
    if (statusElement) {
      statusElement.textContent = message;
    }
  },
};

export default domController;