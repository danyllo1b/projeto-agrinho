let vegetais = [];
let tempoJogo = 40;
let tempoInicio;
let pontuacao = 0;
let jogoAtivo = false;
let tela = "inicio";
let botaoJogar, botaoComo, botaoVoltar;


// SETUP E INTERFACE INICIAL

function setup() {
  createCanvas(500, 400);
  textAlign(CENTER, CENTER);
  criarBotoes();
}


// DRAW - GERENCIADOR DE TELAS

function draw() {
  background(124, 183, 92);

  if (tela === "inicio") {
    mostrarTelaInicial();
  } else if (tela === "como") {
    mostrarComoJogar();
  } else if (tela === "jogo") {
    desenharJogo();
  }
}


// TELA INICIAL E COMO JOGAR

function mostrarTelaInicial() {
  fill(255);
  textSize(36);
  text("Agro Colheita", width/2, 80);
  textSize(18);
  text("Um jogo de agropecuária!", width/2, 120);

  botaoJogar.show();
  botaoComo.show();
  botaoVoltar.hide();
}

function mostrarComoJogar() {
  fill(255);
  textSize(28);
  text("Como Jogar", width/2, 50);
  textSize(18);
  text("Clique nos vegetais maduros para colher\n e ganhar pontos!", width/2, 120);
  text("Vegetais pequenos NÃO dão pontos.\nSe esperar demais, eles estragam!", width/2, 170);
  text("O jogo dura 40 segundos.\nTente bater seu recorde!", width/2, 230);

  botaoJogar.hide();
  botaoComo.hide();
  botaoVoltar.show();
}

// BOTÕES

function criarBotoes() {
  botaoJogar = createButton("JOGAR");
  botaoJogar.position(width / 2 - 60, height / 2);
  botaoJogar.size(120, 40);
  botaoJogar.mousePressed(iniciarJogo);

  botaoComo = createButton("COMO JOGAR");
  botaoComo.position(width / 2 - 60, height / 2 + 60);
  botaoComo.size(120, 40);
  botaoComo.mousePressed(() => { tela = "como"; });

  botaoVoltar = createButton("VOLTAR");
  botaoVoltar.position(width / 2 - 60, height - 70);
  botaoVoltar.size(120, 40);
  botaoVoltar.mousePressed(() => { tela = "inicio"; });
  botaoVoltar.hide();
}


// JOGO PRINCIPAL

function iniciarJogo() {
  vegetais = [];
  for (let i = 0; i < 5; i++) vegetais.push(new Vegetal());
  pontuacao = 0;
  tempoInicio = millis();
  jogoAtivo = true;
  tela = "jogo";
  botaoJogar.hide();
  botaoComo.hide();
  botaoVoltar.hide();
}

function desenharJogo() {
  fill(255);
  textSize(22);
  text("Pontuação: " + pontuacao, width - 120, 38);
  text("Tempo: " + max(0, tempoJogo - int((millis() - tempoInicio) / 1000)) + "s", 90, 38);

  if (jogoAtivo) {
    for (let v of vegetais) {
      v.mostrar();
      v.crescer();
    }

    // Limpa vegetais estragados e repõe
    for (let i = vegetais.length - 1; i >= 0; i--) {
      if (vegetais[i].estado === "estragado") {
        vegetais.splice(i, 1);
        vegetais.push(new Vegetal());
      }
    }

    // Fim do tempo
    if (millis() - tempoInicio > tempoJogo * 1000) {
      jogoAtivo = false;
    }
  } else {
    fill(0, 180);
    rect(0, 0, width, height);
    fill(255);
    textSize(32);
    text("Fim de jogo!", width/2, height/2 - 40);
    textSize(24);
    text("Sua pontuação: " + pontuacao, width/2, height/2 + 10);
    textSize(18);
    text("Clique para voltar ao início.", width/2, height/2 + 50);
  }
}


// INTERAÇÕES DO MOUSE

function mousePressed() {
  if (tela === "jogo" && !jogoAtivo) {
    tela = "inicio";
    botaoJogar.show();
    botaoComo.show();
  }
  // Colher vegetal maduro
  if (tela === "jogo" && jogoAtivo) {
    for (let i = vegetais.length - 1; i >= 0; i--) {
      if (vegetais[i].estado === "maduro" && vegetais[i].clicado(mouseX, mouseY)) {
        pontuacao++;
        vegetais.splice(i, 1);
        vegetais.push(new Vegetal());
      }
    }
  }
}


// CLASSE VEGETAL

class Vegetal {
  constructor() {
    this.x = random(60, width - 60);
    this.y = random(100, height - 60);
    this.tam = 40;
    this.estado = "pequeno"; // pequeno -> maduro -> estragado
    this.crescimento = 0;
    this.tipo = random(["cenoura", "beterraba", "milho"]);
  }

  crescer() {
    this.crescimento += 0.01;
    if (this.crescimento > 2 && this.estado === "maduro") {
      this.estado = "estragado";
    } else if (this.crescimento > 1 && this.estado === "pequeno") {
      this.estado = "maduro";
    }
  }

  mostrar() {
    push();
    translate(this.x, this.y);
    if (this.estado === "pequeno") {
      scale(0.7);
      this.desenharVegetal(color(120, 190, 120, 180));
    } else if (this.estado === "maduro") {
      scale(1);
      this.desenharVegetal();
    } else {
      scale(1.1);
      this.desenharVegetal(color(120, 80, 80, 180));
      stroke(0);
      strokeWeight(2);
      line(-15, 0, 15, 0);
    }
    pop();
  }

  desenharVegetal(cor) {
    noStroke();
    if (this.tipo === "cenoura") {
      fill(cor || color(255, 140, 0));
      ellipse(0, 10, 22, 38);
      fill(34, 139, 34);
      triangle(-7, -10, 0, -25, 7, -10);
    } else if (this.tipo === "beterraba") {
      fill(cor || color(150, 45, 80));
      ellipse(0, 10, 28, 28);
      fill(34, 139, 34);
      triangle(-8, -3, 0, -18, 8, -3);
    } else if (this.tipo === "milho") {
      fill(cor || color(255, 230, 70));
      rect(-8, -4, 16, 32, 8);
      fill(34, 139, 34);
      ellipse(0, -10, 18, 14);
    }
  }

  clicado(mx, my) {
    return dist(mx, my, this.x, this.y) < this.tam/1.7;
  }
}