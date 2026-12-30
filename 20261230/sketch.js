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
      if (this.iY % 2 === 0) {
        return (this.iX * 2) + v;
      } else {
        return (this.iX * 2 - 1) + v;
      }

    }

    this.mY = (v = 0) => {
      return (this.iY * 2) + v;
    }
  }



  drawPattern() {
    const { SIZE } = Pattern;
    const { mX, mY, iX, iY } = this;
    stroke(pColor('cyan'));
    if (iY % 2 === 0) {
      fill(pColor('darkGray'))
    } else {
      fill(pColor('darkGray'))
    }
    beginShape();
    vertex(mX(0) * SIZE, mY(0) * SIZE);
    vertex(mX(0) * SIZE, mY(1) * SIZE);
    vertex(mX(1) * SIZE, mY(2) * SIZE);
    vertex(mX(2) * SIZE, mY(1) * SIZE);
    vertex(mX(2) * SIZE, mY(0) * SIZE);
    vertex(mX(1) * SIZE, mY(1) * SIZE);
    endShape(CLOSE);

    fill(pColor('emeraldGreen'))
    beginShape();
    vertex(mX(2) * SIZE, mY(0) * SIZE);
    vertex(mX(1) * SIZE, mY(1) * SIZE);
    vertex(mX(0) * SIZE, mY(0) * SIZE);
    vertex(mX(1) * SIZE, mY(-1) * SIZE);
    endShape(CLOSE);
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
    //blendMode(EXCLUSION);

    noFill();
  drawFullSquare();

  for (let i = 0; i < iAY; i++) {
    let dEN = random(2, iAX);
    for (let j = 0; j < iAX; j++) {
      if (dEN >= j) {
        ps[i * iAX + j].drawPattern();
      }
    }
    }


}

drawFullSquare = () => {
  strokeWeight(0.5);
  stroke(pColor("magenta"));
    for (let i = 0; i < iAX; i++) {
        for (let j = 0; j < iAY; j++) {
            square(Pattern.SIZE * (i), Pattern.SIZE * (j), Pattern.SIZE);
        }
    }
}

function keyPressed() {
    if (key === 's' || key === 'S') {
        saveCanvas('sketch', 'png');
    }
}
