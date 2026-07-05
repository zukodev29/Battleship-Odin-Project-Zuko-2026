class Gameboard {
  constructor() {
    this.size = 10;
    this.grid = createGrid(this.size);
    this.ships = [];
    this.missedAttacks = [];
  }

  placeShips(ship, x, y, isVertical = false) {
    if (isVertical && y + ship.size > this.size) return false;
    if (!isVertical && x + ship.size > this.size) return false;

    for (let i = 0; i < ship.size; i++) {
        if (isVertical) {
            this.grid[y + i][x] = ship;
        } else {
            this.grid[y][x + i] = ship;
        }
    }
    this.ships.push(ship);
    return true;
  }

  receiveAttack(x, y) {
    const target = this.grid[y][x];

    if (target === null) {
      this.missedAttacks.push([x, y]);
      return "attack missed";
    }

    target.hit();
    return "attack hit";
  }

  allShipsSunk() {
    if (this.ships.length === 0) return false;
    return this.ships.every(ship => ship.isSunk());
  }

  placeFleetRandomly(shipSizes, ShipClass) {
    this.grid = createGrid(this.size); 
    this.ships = [];                   

    shipSizes.forEach(size => {
      let placed = false;

      while (!placed) {
        const x = Math.floor(Math.random() * this.size);
        const y = Math.floor(Math.random() * this.size);
        const isVertical = Math.random() < 0.5;
        const tempShip = new ShipClass(size);

        if (this._isValidPlacement(tempShip, x, y, isVertical)) {
          this.placeShips(tempShip, x, y, isVertical); 
          placed = true;
        }
      }
    });
  }

  _isValidPlacement(ship, x, y, isVertical) {
    if (isVertical && y + ship.size > this.size) return false;
    if (!isVertical && x + ship.size > this.size) return false;

    for (let i = 0; i < ship.size; i++) {
      const currentCell = isVertical ? this.grid[y + i][x] : this.grid[y][x + i];
      if (currentCell !== null) return false; 
    }
    return true;
  }
}

function createGrid(size) {
  const grid = [];
  for(let i = 0; i < size; i++) {
    grid.push(new Array(size).fill(null));
  }
  return grid;
}

export default Gameboard;