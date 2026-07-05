import Player from "./assets/Player";
import Ship from "./assets/Ship";
import gameController from "./assets/gameController";
import domController from "./assets/domController";
import './style.css'

const FLEET_SIZES = [5, 4, 3, 3, 2];

const human = new Player["Player 1", "real"];
const computer = new Player["Computer", "computer"];
const game = new gameController(human, computer);

human.gameboard.placeFleetRandomly(FLEET_SIZES, Ship);
computer.gameboard.placeFleetRandomly(FLEET_SIZES, Ship);

domController.renderBoard("player-board", human.gameboard, false);
domController.renderBoard("computer-board", computer.gameboard, true);
domController.updateStatus("Review your fleet layout! Press Randomize or start attacking");

const randomizeBtn = document.getElementById("randomize-btn");

randomizeBtn.addEventListener("click", () => {

           console.log("Randomize button clicked!");

           human.gameboard.placeFleetRandomly(FLEET_SIZES, Ship);

           domController.renderBoard("player-board", human.gameboard, false);

           domController.updateStatus("Fleet rearranged!");
});

const enemyBoardUI = document.getElementById("computer-board");

enemyBoardUI.addEventListener("click", (e) => {

    if(!e.target.classList.contains("cell") || game.checkWinner() !== null || game.getActivePlayer() !== human) return;

    randomizeBtn.disabled = true;

    const x = parse(e.target.dataset.x);
    const y = parse(e.target.dataset.y);

    const humanTurn = human.attack(computer.gameboard, x, y);
    domController.updateCell("computer-board", humanTurn.x, humanTurn.y, humanTurn.result);

    let winner = game.checkWinner();
    if( winner !== null){
        domController.updateStatus(`Game Over!  ${winner.name} wins the match! 🎉`);
    }

    game.switchTurn();
    domController.updateStatus("Computer is tracking targets...");

    setTimeout(() => {
     const compTurn = computer.attack(human.gameboard);
     domController.updateCell("player-board", compTurn.x, compTurn.y, compTurn.result);

     winner = game.checkWinner();
     if(winner !== null){
        domController.updateStatus(`Game Over! ${winner.name} wins the match! 🤖`);
        return;
     }

     game.switchTurn();
     domController.updateStatus(`${game.getActivePlayer().name}'s turn!`);
    }, 700);
});