# papanetone.io 🎄

O clássico jogo da cobrinha em versão natalina: guie o Papai Noel, colete doces natalinos e puxe uma fila de presentes cada vez maior, sem tropeçar nela.

**[▶ Jogar agora](https://gdiasb12.github.io/papa-netone/)**

<img src="docs/tela.png" alt="Tela do jogo: Papai Noel em pixel art puxando presentes em um tabuleiro natalino" width="300">

## Como jogar

| Ação | Celular | Computador |
| --- | --- | --- |
| Mudar de direção | Deslizar o dedo | Setas ou WASD |
| Pausar | Botão de pausa | Esc ou P |

- Panetones, bengalinhas e biscoitos aparecem aleatoriamente. Cada doce vale 1 ponto, e adiciona um presente à fila. O jogo acelera um pouco aos 5, 10, 20 e 40 pontos, quando chega à velocidade máxima.
- Ao sair por uma borda, você volta pelo lado oposto.
- A partida termina ao bater na própria fila.
- **Itens bônus:** a partir de 5 pontos, uma árvore ou guirlanda piscante surge em um dos cantos. Alcance-a para juntar toda a fila em um único presentão. Ela volta 5 pontos depois de cada junção.

## Moedas e personagens

A cada 3 árvores ou guirlandas capturadas, o jogador ganha 1 moeda. Toque na moeda, no menu ou durante a partida, para ver a explicação e os preços.

| Personagem | Preço |
| --- | --- |
| Nanai Poel, Papai Noelson, Gnomio e Rabujo | Liberados |
| Boneve de Neco e Bicoito | 5 moedas |
| Custa-custa e Cabrito das Neves | 10 moedas |
| Nenino Mey | 20 moedas |

## Recursos

- **Quatro cenários:** Noite de Natal, Neve, Vermelho festivo e Verde pinheiro.
- **Ranking por jogador:** cada nome tem seu recorde, suas moedas e seus personagens. Os dados ficam salvos somente no aparelho.
- **Feito para o celular:** tela em pé e controle por gestos.
- **Pixel art própria**, desenhada por código. O Nanai Poel nasceu de um desenho de Natal colorido à mão.

## Som

"Jingle Bells" tocada com a voz da família, acelerando junto com o jogo, e sons próprios ao pegar árvores e ganhar moedas. O botão ao lado do pause liga ou silencia todos os sons.

## Ranking geral

Os nomes são únicos. Cada conta recebe um código, mostrado no menu, para entrar em outro celular com o botão **Já tenho conta**. Recordes, moedas e personagens ficam salvos no Firebase; o jogo continua funcionando sem internet.

## Desenvolvimento

HTML, CSS e JavaScript puro (ES modules), com Canvas. Sem dependências nem build.

```bash
python3 -m http.server   # abra http://localhost:8000
node tests/smoke.js      # teste no navegador (requer Playwright)
```

## Autores

Laura, Isaque e Gabriel.
