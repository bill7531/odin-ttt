



const Gameboard = (function(){
    let board = [["","",""],["","",""],["","",""]];

    const getBoard = () => board;

    const resetBoard = () => {
        for (let i = 0; i < 3; i++) {
            for (let j = 0; j < 3; j++) {
                board[i][j] = "";
            }
        }
    };
    const printBoard = () => {
        console.log(board[0]);
        console.log(board[1]);
        console.log(board[2]);
    }
    const placeMarker = (marker, x, y) =>{
        if (board[x][y] != ""){
            return false
        }
        else{
            board[x][y] = marker;
            return true;
        }
    }
    return {getBoard, resetBoard, placeMarker, printBoard};
})();

function createPlayer(name, marker){
    let score = 0;
    // this.name = name;
    // this.marker = marker;
    const getName = () => name;
    const getMarker = () => marker;
    const getScore = () => score;
    let goFirst = false;
    const setGoFirst = function(){
        goFirst = true;
    }
    const setMarker = function (newMarker){
        marker = newMarker;
    }
    const setScore = function(){
        score++;
    }
    const resetScore = function(){
        score = 0;
    }
    return {getName, getMarker, getScore, setMarker, setScore, resetScore, setGoFirst}
}

const Game = (function(){
    let player1, player2, firstPlayer, secondPlayer
    let turn = 1;
    let isGameDone = false;
    let winner="";
    let player1First;

    const newGame = function(){
        Gameboard.resetBoard();
        turn = 1;
        isGameDone = false;
        winner = "";
        setOrder(player1First);
    }
    
    const getTurn = function(){
        return turn;
    }

    const setOrder = function(order){
        if (order){
            firstPlayer = player1;
            secondPlayer = player2;
        }
        else{
            firstPlayer = player2;
            secondPlayer = player1;
        }
    }

    const setPlayer = function(player1Name, player2Name, order){
        player1First = order;
        player1 = createPlayer(player1Name, "X");
        player2 = createPlayer(player2Name, "O");
        setOrder(order);
    }
    
    const startTurn = function(x, y){
        const currentPlayer = (turn % 2 === 1) ? firstPlayer : secondPlayer;
        
        const success = playTurn(currentPlayer, x, y);
        
        if (success) {
            isGameDone = checkGameOver(currentPlayer);
        }
        return success;
    }
    
    const playTurn = function(player, x, y){
        marker = player.getMarker();
        if (Gameboard.placeMarker(marker, x, y)){
            Gameboard.printBoard();
            turn++;
            return true;
        }
        else{
            return false;
        }
    }
   

    const checkGameOver  = function(currentPlayer){
        if (hasLine()){
            console.log(`${currentPlayer.getName()} wins!`);
            winner = currentPlayer.getName();
            currentPlayer.setScore()
            setPlayOrder(currentPlayer)
            return true;
        }
        else if (turn == 10){
            console.log("It's a tie!")
            winner = ""
            player1First = !player1First;
            return true;
        }
        return false;
    }

    const hasLine = function(){
        let board = Gameboard.getBoard();
        if (turn < 5){
            return false;
        }
        else{
            if (board[1][1]!= ""){
                if(board[0][0] == board[1][1] && board[1][1] == board[2][2])
                    return true;
                else if (board[0][2] == board[1][1] && board[1][1] == board[2][0])
                    return true;    
            }
            for (let i = 0; i < 3; i++){
                if (board[i][0] != "" && board[i][0] == board[i][1] && board[i][1] == board[i][2])
                    return true;
                if (board[0][i] != "" && board[0][i] == board[1][i] && board[1][i] == board[2][i])
                    return true;
                }
            }
            return false;
    }

    const getGameStatus = function(){
        return isGameDone;
    }

    const getWinner = function(){
        return winner;
    }

    const setPlayOrder = function(currentPlayer){
        if (currentPlayer == player1){
            player1First = false;
        }
        else{
            player1First = true;
        }
    }

    const getOrder = function(){
        return player1First;
    }

    const getScore = function(){
        return [player1.getScore(), player2.getScore()];
    }

    
    return {startTurn, newGame, setPlayer, getGameStatus, getWinner, getTurn, getOrder, getScore}
})()

const GUI = (function(){
    const player1Icon = document.querySelector(".player1-icon");
    const player2Icon = document.querySelector(".player2-icon");
    const board = document.querySelector(".board");
    let player1Name
    let player2Name
    let player1First = true
    const header = document.querySelector(".header");
    const footer = document.querySelector(".footer");
    const winnerBanner = document.querySelector(".winner-banner")
    const resetButton = document.querySelector(".reset-button");
    const headerStatus = document.querySelector(".game-status");
    const scoreBoard = document.querySelector(".score-board");


    let player1IoncIndex = 0;
    let player2IoncIndex = 1;

    
    const playerSubmitButton = document.getElementById("player-submit");
    const playerDialog = document.getElementById("player-dialog");
    const playerIcons = [
        '<svg class="player-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><title>CROSS</title><path d="M13.46,12L19,17.54V19H17.54L12,13.46L6.46,19H5V17.54L10.54,12L5,6.46V5H6.46L12,10.54L17.54,5H19V6.46L13.46,12Z" /></svg>',
        '<svg class="player-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><title>CIRCLE</title><path d="M12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4A8,8 0 0,1 20,12A8,8 0 0,1 12,20M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2Z" /></svg>',
        '<svg class="player-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><title>TRIANGLE</title><path d="M12,2L1,21H23M12,6L19.53,19H4.47" /></svg>',
        '<svg class="player-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><title>SQUARE</title><path d="M3,3H21V21H3V3M5,5V19H19V5H5Z" /></svg>',
        '<svg class="player-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><title>STAR</title><path d="M12,15.39L8.24,17.66L9.23,13.38L5.91,10.5L10.29,10.13L12,6.09L13.71,10.13L18.09,10.5L14.77,13.38L15.76,17.66M22,9.24L14.81,8.63L12,2L9.19,8.63L2,9.24L7.45,13.97L5.82,21L12,17.27L18.18,21L16.54,13.97L22,9.24Z" /></svg>',
        '<svg class="player-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><title>HEXAGON</title><path d="M21,16.5C21,16.88 20.79,17.21 20.47,17.38L12.57,21.82C12.41,21.94 12.21,22 12,22C11.79,22 11.59,21.94 11.43,21.82L3.53,17.38C3.21,17.21 3,16.88 3,16.5V7.5C3,7.12 3.21,6.79 3.53,6.62L11.43,2.18C11.59,2.06 11.79,2 12,2C12.21,2 12.41,2.06 12.57,2.18L20.47,6.62C20.79,6.79 21,7.12 21,7.5V16.5M12,4.15L5,8.09V15.91L12,19.85L19,15.91V8.09L12,4.15Z" /></svg>'
    ]

    const getNextIcon =function(currentIndex, excludeIndex){
        currentIndex = (currentIndex + 1)%playerIcons.length;
        excludeIndex = (excludeIndex)%playerIcons.length;
        ((currentIndex == excludeIndex))?currentIndex+=1:currentIndex;
        return currentIndex%playerIcons.length;
    }

    playerDialog.showModal();

    player1Icon.addEventListener("click", function(){
        player1IoncIndex = getNextIcon(player1IoncIndex, player2IoncIndex);
        player1Icon.innerHTML = playerIcons[player1IoncIndex];
    })


    player2Icon.addEventListener("click", function(){
        player2IoncIndex = getNextIcon(player2IoncIndex, player1IoncIndex);
        player2Icon.innerHTML = playerIcons[player2IoncIndex];
    })

    board.addEventListener("click", function(e){
        const target = e.target;
        let gameDone = Game.getGameStatus();
        let isOddTurn = (Game.getTurn() % 2 === 1);
        let x, y
        
        if (target.classList.contains("cell")){
            x = parseInt(target.getAttribute("x"));
            y = parseInt(target.getAttribute("y"));
        }
        if (!gameDone){
            const success = Game.startTurn(x, y);
            if (success){
                target.innerHTML = currentIcon(isOddTurn);
                updateGameStatusDisplay();
            }
        }
        gameDone = Game.getGameStatus();
        if (gameDone){
            endGame();
        }
           
    })

    const endGame = function(){
        board.classList.add("disabled")
        const winner = Game.getWinner();
        if (winner == "")
            winnerBanner.innerHTML = 'It\'s a tie!'
        else
            winnerBanner.innerHTML = `${winner} wins!`
        updateGameScoreBoard();
        headerStatus.innerHTML ="";
    }
    

    const resetGame = function(){
        board.classList.remove("disabled")
        Game.newGame();
        player1First = Game.getOrder();
        const cells = document.querySelectorAll(".cell");
        cells.forEach(cell => {
            cell.innerHTML = ""; 
        });
        winnerBanner.innerHTML = "";
        updateGameStatusDisplay();
        updateGameScoreBoard();
    }
    
    const updateGameStatusDisplay = function(){
        let currentPlayerName
        if (Game.getOrder()){
            currentPlayerName = (Game.getTurn() % 2 === 1) ? player1Name : player2Name;
        }
        else{
            currentPlayerName = (Game.getTurn() % 2 === 1) ? player2Name : player1Name;
        }
        headerStatus.innerHTML = `${currentPlayerName}'s turn`;
    }

    const updateGameScoreBoard = function(){
        const [player1Score, player2Score] = Game.getScore();
        scoreBoard.innerHTML = `${player1Name}: ${player1Score} | ${player2Name}: ${player2Score}`
    }

    const currentIcon = function(oddTurn){
        let firstPlayerIconIndex, secondPlayerIconIndex;
        if (player1First){
            firstPlayerIconIndex = player1IoncIndex;
            secondPlayerIconIndex = player2IoncIndex;
        }
        else{
            firstPlayerIconIndex = player2IoncIndex;
            secondPlayerIconIndex = player1IoncIndex;
        }
        if (oddTurn)
            return playerIcons[firstPlayerIconIndex];
        else
            return playerIcons[secondPlayerIconIndex];
    }   
            

    playerSubmitButton.addEventListener("click", function(e){
        e.preventDefault();
        player1Name = document.getElementById("player1").value;
        player2Name = document.getElementById("player2").value;
        player1First = !(document.getElementById("whoFirstToggle").checked);
        Game.setPlayer(player1Name, player2Name, player1First);
        Game.newGame();
        playerDialog.close()
        updateGameStatusDisplay();
        updateGameScoreBoard();
        console.log(player1First);
    })

    resetButton.addEventListener("click", function(){
        resetGame();
    })

})()





    
    