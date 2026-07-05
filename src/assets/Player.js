import Gameboard from "./Gameboard";

class Player {
    constructor(name, type = 'real') {
        this.name = name;
        this,type = type;
        this.gameboard = new Gameboard();
        this.attackHistory = new Set();
    }
     attack(opponentBoard, x, y) {
    let targetX = x;
    let targetY = y;

    if (this.type === 'computer') {
      ({ x: targetX, y: targetY } = this._generateComputerCoords(opponentBoard.size));
    }

    const moveKey = `${targetX},${targetY}`;
    this.attackHistory.add(moveKey);

    const result = opponentBoard.receiveAttack(targetX, targetY);
    
    return { x: targetX, y: targetY, result };
  }

  _generateComputerCoords(boardsSize) {
    let x, y, key;
    do{
        x = Math.floor(Math.random() * boardsSize);
        y = Math.floor(Math.random() * boardsSize);
        key = `${x},${y}`;
    } while (this.attackHistory.has(key));

    return{ x, y};
  }
}

export default Player;