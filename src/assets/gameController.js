class GameController {
    cosntructor(player1, player2) {
        this.players = [player1, player2];
        this.activePlayerIndex = 0;
    }
    getActivePlayer() {
        return this.players[this.activePlayerIndex];
    }

    getOpponent() {
        return this.players[this.activePlayerIndex === 0 ? 1 : 0];
    }

    switchTurn() {
        this.activePlayerIndex = this.activePlayerIndex === 0 ? 1: 0;
    }

    checkWinner() {
        const p1 = this.players[0];
        const p2 = this.players[1];

        if(p2.gameboard.allShipsSunk()) return p1;
        if(p1.gameboard.allShipsSunk()) return p2;

        return null;
    }
}

export default GameController;