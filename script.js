class BallSortPuzzle {
    constructor() {
        this.tubes = [];
        this.selectedTube = null;
        this.moves = 0;
        this.colors = ['red', 'blue', 'green', 'yellow', 'purple', 'orange', 'pink', 'teal'];
        this.ballsPerColor = 4;
        this.emptyTubes = 2;
        
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.newGame();
    }

    setupEventListeners() {
        document.getElementById('new-game-btn').addEventListener('click', () => this.newGame());
        document.getElementById('reset-btn').addEventListener('click', () => this.resetGame());
        document.getElementById('play-again-btn').addEventListener('click', () => this.newGame());
        document.getElementById('add-tube-btn').addEventListener('click', () => this.addExtraTube());
    }

    newGame() {
        this.moves = 0;
        this.selectedTube = null;
        this.updateMovesDisplay();
        this.generatePuzzle();
        this.renderTubes();
        this.hideWinModal();
    }

    resetGame() {
        this.moves = 0;
        this.selectedTube = null;
        this.updateMovesDisplay();
        this.renderTubes();
        this.hideWinModal();
    }

    generatePuzzle() {
        // Create balls for each color
        let allBalls = [];
        for (let color of this.colors) {
            for (let i = 0; i < this.ballsPerColor; i++) {
                allBalls.push(color);
            }
        }

        // Shuffle the balls
        this.shuffleArray(allBalls);

        // Distribute balls into tubes
        this.tubes = [];
        const totalTubes = this.colors.length + this.emptyTubes;
        
        for (let i = 0; i < totalTubes; i++) {
            if (i < this.colors.length) {
                // Fill tubes with balls
                const tubeBalls = allBalls.slice(i * this.ballsPerColor, (i + 1) * this.ballsPerColor);
                this.tubes.push([...tubeBalls]);
            } else {
                // Empty tubes
                this.tubes.push([]);
            }
        }
    }

    shuffleArray(array) {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
    }

    renderTubes() {
        const container = document.getElementById('tubes-container');
        container.innerHTML = '';

        this.tubes.forEach((tube, index) => {
            const tubeElement = this.createTubeElement(tube, index);
            container.appendChild(tubeElement);
        });
    }

    createTubeElement(tube, index) {
        const tubeDiv = document.createElement('div');
        tubeDiv.className = 'tube';
        tubeDiv.dataset.index = index;

        // Add balls to the tube with proper spacing to prevent overlap
        tube.forEach((color, ballIndex) => {
            const ball = document.createElement('div');
            ball.className = `ball ${color}`;
            // Position balls with proper spacing - each ball takes 55px (50px height + 5px gap)
            ball.style.bottom = `${ballIndex * 55 + 10}px`;
            tubeDiv.appendChild(ball);
        });

        // Add click event
        tubeDiv.addEventListener('click', () => this.handleTubeClick(index));

        return tubeDiv;
    }

    addExtraTube() {
        // Add a new empty tube
        this.tubes.push([]);
        this.renderTubes();
    }

    handleTubeClick(tubeIndex) {
        if (this.selectedTube === null) {
            // Select source tube
            if (this.tubes[tubeIndex].length > 0) {
                this.selectedTube = tubeIndex;
                this.updateTubeSelection();
            }
        } else {
            // Try to pour from selected tube to clicked tube
            if (this.selectedTube !== tubeIndex) {
                this.tryPour(this.selectedTube, tubeIndex);
            }
            this.selectedTube = null;
            this.updateTubeSelection();
        }
    }

    tryPour(fromIndex, toIndex) {
        const fromTube = this.tubes[fromIndex];
        const toTube = this.tubes[toIndex];

        if (fromTube.length === 0) return;

        const topBallColor = fromTube[fromTube.length - 1];
        const topBallCount = this.getTopBallCount(fromTube, topBallColor);

        // Check if we can pour
        if (this.canPour(fromTube, toTube, topBallColor, topBallCount)) {
            // Perform the pour
            const ballsToMove = Math.min(topBallCount, 4 - toTube.length);
            
            for (let i = 0; i < ballsToMove; i++) {
                const ball = fromTube.pop();
                toTube.push(ball);
            }

            this.moves++;
            this.updateMovesDisplay();
            this.renderTubes();
            this.checkWinCondition();
        }
    }

    canPour(fromTube, toTube, ballColor, ballCount) {
        // Can't pour if receiving tube is full
        if (toTube.length >= 4) return false;

        // Can pour to empty tube
        if (toTube.length === 0) return true;

        // Can only pour onto same color
        const topColor = toTube[toTube.length - 1];
        if (topColor !== ballColor) return false;

        // Check if there's enough space
        const availableSpace = 4 - toTube.length;
        return ballCount <= availableSpace;
    }

    getTopBallCount(tube, color) {
        let count = 0;
        for (let i = tube.length - 1; i >= 0; i--) {
            if (tube[i] === color) {
                count++;
            } else {
                break;
            }
        }
        return count;
    }

    updateTubeSelection() {
        const tubeElements = document.querySelectorAll('.tube');
        tubeElements.forEach((tube, index) => {
            tube.classList.remove('selected');
            if (index === this.selectedTube) {
                tube.classList.add('selected');
            }
        });
    }

    updateMovesDisplay() {
        document.getElementById('moves').textContent = this.moves;
    }

    checkWinCondition() {
        const isWon = this.tubes.every(tube => {
            // Empty tube is valid
            if (tube.length === 0) return true;
            
            // Tube with balls must be all the same color
            const firstColor = tube[0];
            return tube.every(ball => ball === firstColor);
        });

        if (isWon) {
            this.showWinModal();
        }
    }

    showWinModal() {
        document.getElementById('final-moves').textContent = this.moves;
        document.getElementById('win-modal').style.display = 'block';
    }

    hideWinModal() {
        document.getElementById('win-modal').style.display = 'none';
    }
}

// Initialize the game when the page loads
document.addEventListener('DOMContentLoaded', () => {
    new BallSortPuzzle();
});
