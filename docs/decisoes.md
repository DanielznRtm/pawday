# Decisões

Registradas a partir de 26/12/2026. Se uma decisão mudar, atualize a regra e o motivo no mesmo PR.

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

Se o pet ainda espera, a meta renova por 4 semanas (28 dias), depois que o responsável confirma. Cada renovação é um ciclo separado de 4 semanas, com nova confirmação.

**Motivo:** a estimativa pode errar para menos, e o pet não deve perder o apoio por isso. Semanas inteiras combinam com a liberação semanal do dinheiro.

## 6. Prazo e entrega

- **Prazo final:** 28/02/2027, 23:59 UTC.
- **Primeiro envio do Writeup:** 10/02/2027, como garantia.
- **Envio final, nossa meta:** 24/02/2027.
- **Entrega:** site no ar até o fim do julgamento, notebook público no Kaggle, vídeo de até 3 minutos e Writeup em inglês de até 1.500 palavras.

**Motivo:** quatro dias de folga cobrem um problema de última hora no site, no vídeo ou no envio. O primeiro envio existe porque rascunho não enviado não é julgado.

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

## 12. Posicionamento

O fundo médico do PetFinder.my cuida da emergência; o PawDay cuida da espera. A meta não inclui cirurgia nem tratamento.

**Motivo:** eles já arrecadam por animal para casos médicos.

## 13. Quais pets entram

Só cães e gatos para adoção. Quem cadastra declara que o pet não está à venda; sem isso, o cadastro não é salvo.

**Motivo:** o modelo só aprendeu com cães e gatos, e doação não deve financiar venda.

## 14. Idade no formulário

O formulário recebe a idade em anos e meses, mostra por extenso e pede confirmação.

**Motivo:** erro de idade é comum e muda a previsão.

## 15. Comparação com a divisão igual

No notebook, o modelo também é comparado com a divisão igual entre todos os pets.

**Motivo:** é a alternativa mais simples de distribuir o dinheiro.

## 16. Contribuição para a plataforma

É opcional, de 10%, somada à doação e desmarcada por padrão. Aparece em linha separada no extrato. Não paga dias do pet nem conta para o mínimo da decisão 11. Como todo pagamento do projeto, é simulada.

**Motivo:** ajuda a pagar a hospedagem sem enganar o doador.

## 17. Formato do dinheiro

O formato segue o idioma escolhido no site, nunca o do navegador: "RM 5,000" em inglês e "RM 5.000" em português.

**Motivo:** evitar valor ambíguo.

## 18. Tela de pagamento

O pagamento simulado usa um QR inventado, que não leva a nenhum pagamento, com aviso na tela. Nada de logos, textos ou depoimentos do PetFinder.my.

**Motivo:** ninguém pode pagar de verdade por engano.

## 19. Cores

As cores ficam em variáveis CSS.

**Motivo:** permitir embutir o PawDay em outro site.

## 20. Última liberação

A última liberação cobre só os dias que restam. Exemplo: 40 dias são 5 semanas e mais 5 dias.

**Motivo:** arredondar para cima aumentaria a meta sem necessidade.

## 21. O que os visitantes criam

O que qualquer visitante criar no site (cadastro de pet ou página de teste) só abre para quem tem o link, não aparece em nenhuma lista e é apagado depois de 7 dias. O formulário pede um nome inventado, com até 30 caracteres e sem links. As listas públicas mostram só os exemplos do projeto.

**Motivo:** evitar ofensas e dados pessoais em uma demonstração aberta.

## Em teste, ainda não decidido

Esta seção guarda hipóteses. Nada daqui vira código antes de virar decisão.

### Página de aniversário ou de adoção

No aniversário ou no dia da adoção de um pet, o dono cria uma página. Os amigos pagam semanas de cuidado de um pet que ainda espera.

- **Pedido:** a página pede 4 semanas. Cada amigo vê primeiro 1 semana, com o custo por dia, e pode escolher um valor menor, em dias inteiros e com o mínimo da decisão 11.
- **Valor da semana:** 7 vezes o custo diário do pet que espera.
- **Quem recebe:** a decisão 4 escolhe o pet quando a página é criada. Ele fica fixo até completar as 4 semanas ou não faltar mais nenhum dia para ele. Nesse caso, o resto vai para o próximo, escolhido do mesmo jeito. É uma exceção à regra de pagar um dia por vez e recalcular.
- **Se o pet for adotado antes:** as semanas ainda não liberadas vão para o próximo, escolhido do mesmo jeito. A página avisa isso antes do pagamento, e o extrato mostra a troca.
- **Durante a competição:** as páginas de exemplo são inventadas. Qualquer pessoa pode criar uma página para testar, com nome e data, sem enviar foto.

**Critério para virar decisão:** em 10 conversas, pelo menos 5 pessoas doariam e 3 donos criariam a página.
