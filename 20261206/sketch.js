const WIDTH = 1080;
const HEIGHT = 1350;
let iAX = 0, iAY = 0;
let ps = [];

class Pattern {
    static get SIZE() {
        return 20;
    }

    static get H_SIZE() {
        return this.SIZE / 2;
    }

    constructor(iX, iY) {
        this.iX = iX;
        this.iY = iY;
        this.mX = (v = 0) => {
            return (this.iX * 2) + v;
        }

        this.mY = (v = 0) => {
            return (this.iY * 2) + v;
        }
    }

    drawPattern() {
        const { SIZE } = Pattern;
        const { mX, mY, iX, iY } = this;
        noFill();

        stroke(pColor('emeraldGreen', 255));
        let n = noise(iX, iY);
        if (n > 0.80) {
            stroke(pColor('skyBlues', 255));
            circle(SIZE * mX(0.5), SIZE * mY(-1), SIZE / 4);
        }
        else if (n > 0.55) {
            stroke(pColor('neonRed', 255));
            line(SIZE * mX(), SIZE * mY(), SIZE * mX(1), SIZE * mY(-2));
            line(SIZE * mX(0), SIZE * mY(-1), SIZE * mX(1), SIZE * mY(-1));

        }
        line(SIZE * mX(), SIZE * mY(), SIZE * mX(0), SIZE * mY(-1));
        line(SIZE * mX(0), SIZE * mY(-1), SIZE * mX(1), SIZE * mY(-2));
        line(SIZE * mX(1), SIZE * mY(-2), SIZE * mX(1), SIZE * mY(-1));


    }
}

function init() {
    iAX = Math.floor(width / (Pattern.SIZE)) + 1;
    iAY = Math.floor(height / (Pattern.SIZE)) + 1;

    for (let i = 0; i < iAX; i++) {
        for (let j = 0; j < iAY; j++) {
            ps.push(new Pattern(i, j));
        }
    }

}

function setup() {
    createCanvas(WIDTH, HEIGHT);
    init();
}

function draw() {
    noLoop();
    fill(pColor("darkGray"));
    rect(0, 0, width, height);
    // blendMode(EXCLUSION);

    for (let i = 0; i < 1; i++) {
        for (let p of ps) {
            p.drawPattern();
        }
    }

    noFill();
    drawDiagonalFullSquare();
}

drawDiagonalFullSquare = () => {
    stroke(pColor('cyan', 50));
    for (let i = 0; i < iAX; i++) {
        line(Pattern.SIZE * i, 0, Pattern.SIZE * iAX, Pattern.SIZE * (iAX - i));
        line(Pattern.SIZE * i, 0, 0, Pattern.SIZE * i);
    }

    for (let j = 0; j < iAY; j++) {
        line(0, Pattern.SIZE * j, Pattern.SIZE * iAX, Pattern.SIZE * (iAX + j));
        line(Pattern.SIZE * iAX, Pattern.SIZE * j, 0, Pattern.SIZE * (iAX + j));
    }
}

function keyPressed() {
    if (key === 's' || key === 'S') {
        saveCanvas('sketch', 'png');
    }
}