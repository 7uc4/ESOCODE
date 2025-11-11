/*
ESO CODE — Autômato #01
© 2025 Isabelle Plothow. Todos os direitos reservados.
*/

let particulas = [];
let margem = 220;
let tempoDesenho = 300000; // 5 minutos = 300000milissegundos  1 minuto = 60000
let totalDesenhos = 5;
let iniciaDesenho;
let desenhoInicial = 0;

function setup() {
    pixelDensity(1)
    createCanvas(1440, 2560);
    frameRate(30);
    background('#ede7d9');
    colorMode(HSB, 360, 100, 100, 255);
    blendMode(MULTIPLY);
    strokeWeight(1.6);

    iniciaDesenho = millis();
    for (let i = 0; i < 2000; i++) {
        particulas[i] = new Particula();
    }
}

function draw() {
    if (millis() - iniciaDesenho >= tempoDesenho) {
        proximoDesenho();
    }
    for (let i = 0; i < particulas.length; i++) {
        particulas[i].update(desenhoInicial);
        particulas[i].display();
    }
}

function proximoDesenho() {
    iniciaDesenho = millis();
    desenhoInicial = (desenhoInicial + 1) % totalDesenhos;

    blendMode(BLEND);
    background('#ede7d9');
    blendMode(MULTIPLY);

    for (let particula of particulas) {
        particula.reset();
    }
}

class Particula {
    constructor() {
        this.p = createVector(random(margem, width - margem), random(margem, height - margem));
        this.v = createVector(0, 0);
    }
    reset() {
        this.p.set(random(margem, width - margem), random(margem, height - margem));
        this.v.set(0, 0);
    }

    update(desenho) {
        if (desenho == 0) {
            this.desenho00();
        } else if (desenho == 1) {
            this.desenho01();
        } else if (desenho == 2) {
            this.desenho02();
        } else if (desenho == 3) {
            this.desenho03();
        } else if (desenho == 4) {
            this.desenho04();
        }
        this.applyBoundaries();
    }

    desenho00() {
        let scale = 0.00321;
        let n = noise(this.p.x * scale, this.p.y * scale, millis() * 0.00005);
        let a = n * TWO_PI * 2;
        this.v.set(cos(a) * random(-3, 3), sin(a));
        this.v.mult(2);
    }

    desenho01() {
        let scale = 0.000321;
        let n = noise(this.p.x * scale, this.p.y * scale, millis() * 0.00005);
        let a = n * TWO_PI * 3;
        this.v.set(cos(a) * random(-2, 2), sin(a));
        this.v.mult(2);
    }

    desenho02() {
        let scale = 0.03021;
        let n = noise(this.p.x * scale, this.p.y * scale, millis() * 0.00005);
        let a = n * TWO_PI * 3;
        this.v.set(cos(a) * random(-8, 10), sin(a));
        this.v.mult(2);
    }

    desenho03() {
        let scale = 0.000321;
        let n = noise(this.p.x * scale, this.p.y * scale, millis() * 0.00005);
        let a = n * TWO_PI * 2;
        this.v.set(cos(a) * random(-2, 10), sin(a));
        this.v.mult(2);
    }

    desenho04() {
        let scale = 0.000321;
        let n = noise(this.p.x * scale, this.p.y * scale, millis() * 0.00005);
        let a = n * TWO_PI * 2;
        this.v.set(cos(a) * random(-10, 10), sin(a));
        this.v.mult(2);
    }

    applyBoundaries() {
        let push = 50;
        if (this.p.x < margem + push) {
            this.v.x += map(this.p.x, margem, margem + push, 2, 0);
        } else if (this.p.x > width - margem - push) {
            this.v.x -= map(this.p.x, width - margem - push, width - margem, 0, 2);
        }
        if (this.p.y < margem + push) {
            this.v.y += map(this.p.y, margem, margem + push, 2, 0);
        } else if (this.p.y > height - margem - push) {
            this.v.y -= map(this.p.y, height - margem - push, height - margem, 0, 2);
        }
        this.p.add(this.v);
        this.p.x = constrain(this.p.x, margem, width - margem);
        this.p.y = constrain(this.p.y, margem, height - margem);
    }

    display() {
        let hue = map(noise(this.p.x * 0.01, this.p.y * 0.01), 0, 1, 250, 290);
        stroke(hue, 100, 95, 40);
        point(this.p.x, this.p.y);
    }
}

