# Decisões

Registradas em 26/12/2026. Se uma decisão mudar, atualize a regra e o motivo no mesmo PR.

## 1. Da previsão para os dias

A espera é a média dos dias de cada faixa, ponderada pelas probabilidades do modelo. O resultado é arredondado para dias inteiros antes de ser multiplicado pelo custo diário.

| Faixa | Espera depois do anúncio | Dias usados na conta |
| ----- | ------------------------ | -------------------- |
| 0     | mesmo dia                | 0                    |
| 1     | 1 a 7 dias               | 4                    |
| 2     | 8 a 30 dias              | 19                   |
| 3     | 31 a 90 dias             | 60,5                 |
| 4     | sem adoção após 100 dias | 100                  |

Os dias de cada faixa ficam em `ml/model.json`.

**Motivo:** a média usa toda a previsão, não só a faixa mais provável, e o arredondamento faz a conta da tela fechar.

## 2. Última faixa e teto

A última faixa conta como 100 dias, que também é o teto da meta inicial. As renovações ficam fora desse teto (decisão 5).

**Motivo:** os dados não dizem quanto esses pets esperaram além de 100 dias, e um número maior seria inventado.

## 3. Custo diário

O responsável informa o custo de um dia: padrão RM 5, mínimo RM 1, máximo RM 10. A tela diz que o valor foi informado por ele.

**Motivo:** quem cuida do pet conhece o custo, e os limites evitam metas absurdas.

## 4. Quem mais precisa

É o pet com mais dias descobertos. O sistema paga um dia por vez a esse pet e recalcula. No empate, vale o cadastro mais antigo.

A sobra menor que um dia espera a próxima doação e aparece no extrato como "no fundo". Ela não pula para um pet mais barato.

**Motivo:** a regra cabe em uma frase, e recalcular a cada dia faz a doação mudar de pet assim que outro passa a precisar mais. Pular para um pet mais barato favoreceria o custo baixo, não a necessidade.

## 5. Quando os dias acabam

Se o pet ainda espera, a meta renova por 30 dias, depois que o responsável confirma. Cada renovação é um ciclo separado de 30 dias, com nova confirmação.

**Motivo:** a estimativa pode errar para menos, e o pet não deve perder o apoio por isso.

## 6. Prazo e entrega

- **Prazo final:** 28/02/2027, 23:59 UTC.
- **Nossa meta:** 24/02/2027.
- **Entrega:** site no ar até o fim do julgamento, notebook público no Kaggle, vídeo de até 3 minutos e Writeup em inglês de até 1.500 palavras.

**Motivo:** quatro dias de folga cobrem um problema de última hora no site, no vídeo ou no envio.

## 7. Acesso do responsável

Não há login. O cadastro gera um link secreto, usado para confirmar a semana. O banco guarda só o hash do segredo.

**Motivo:** um link é mais simples que uma conta, e quem ler o banco não consegue confirmar no lugar do responsável.

## 8. Banco e hospedagem

PostgreSQL: no Docker em desenvolvimento e no Neon em Preview e Production. O site fica na Vercel.

**Motivo:** o mesmo tipo de banco em todos os ambientes reduz surpresas entre o teste e o site no ar.

## 9. Fase 1 sem modelo

O notebook ainda não existe. A fase 1 usa valores fixos em pets inventados, sem `ml/model.json` provisório.

**Motivo:** um modelo provisório poderia ser confundido com um resultado real.

## 10. Versão do Node.js

Node.js 26, no `package.json` e no `.nvmrc`. Em `engines.node`, use `"26.x"`. O CI lê do `package.json`. A Vercel oferece essa versão (conferido na documentação dela em 26/12/2026).

**Motivo:** o `.nvmrc` serve a quem roda o projeto localmente, e o CI precisa de uma única fonte.

## 11. Doação para um pet específico

A doação é em dias inteiros. O mínimo é o menor número de dias que soma pelo menos RM 5, ou os dias que faltam, se forem menos. Exemplo: com custo de RM 2 por dia, o mínimo é 3 dias (RM 6).

**Motivo:** dias inteiros não deixam sobra, e o mínimo evita doações muito pequenas sem impedir que alguém complete a meta.
