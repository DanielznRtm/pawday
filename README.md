# PawDay

**Sponsor the days a shelter pet waits for a home.**
**Apadrinhe os dias que um pet espera por um lar.**

[English](#english) · [Português](#português)

---

## English

> **Status:** in development for the [PetFinder.my - AI Fur Good](https://www.kaggle.com/competitions/petfinder-ai-fur-good) hackathon. There is no live demo yet. Every payment in this project is simulated.

### The problem

A "Donate now" button asks for money without saying how much is needed or what it pays for. Rescuers, meanwhile, pay for food and care every single day a pet waits for adoption.

### The idea

PawDay gives each pet a goal anyone can understand: the number of days it will probably wait, times the cost of one day of care.

1. A rescuer fills in a short form about the pet.
2. A machine learning model estimates how long the pet is likely to wait.
3. The estimate becomes a goal in Malaysian ringgit (RM).
4. Donors sponsor days, for one pet or for whoever needs it most.

Example with a made-up pet: Bruno is expected to wait 40 days, and one day of care costs RM 5. His goal is RM 200, and a RM 25 gift covers 5 days.

```mermaid
flowchart LR
    A[Pet form] --> B[Model estimates the wait]
    B --> C[Days x daily cost = goal]
    C --> D[Donors sponsor days]
    D --> E[Money released week by week]
```

### What the model does

- **Data:** [PetFinder.my Adoption Prediction](https://www.kaggle.com/competitions/petfinder-adoption-prediction), 14,993 labeled pet profiles.
- **Target:** how long the pet waited after being listed, in five ranges; the last one groups pets still not adopted after 100 days.
- **Validation:** listings from the same rescuer never appear in both training and test data. Every model is compared with simple baselines.
- **In the product:** the estimate sets each pet's goal and decides where "needs it most" donations go.
- **Running cost:** the trained model is a small file that runs in the visitor's browser, with no paid AI service.

Results, error analysis and limitations will be published here with the final notebook.

### Safeguards

- Goals are recalculated on the server and have a maximum value.
- Money is released one week at a time, after the rescuer confirms the pet is still waiting. If the pet is adopted early, the remaining days go to the next pet.
- Donations have minimum amounts, rate limits and protection against duplicate clicks.
- The model estimates a wait. It does not predict an adoption date, and sponsoring a pet does not make adoption faster.

### Run it locally

You need [Docker](https://www.docker.com/) and the Node.js version set in `.nvmrc`. A GitHub Codespace already includes Docker.

```bash
git clone https://github.com/DanielznRtm/pawday.git
cd pawday
npm install
npm run dev
```

Then open `http://localhost:3000`. Run the tests with `npm test`.

### Repository map

| Folder      | What is inside                                 |
| ----------- | ---------------------------------------------- |
| `app/`      | Pages and API routes (Next.js)                 |
| `models/`   | Business rules: wait estimate, donation split  |
| `ml/`       | Notebook, exported model and model card        |
| `infra/`    | Local database and migrations                  |
| `tests/`    | Automated tests                                |
| `AGENTS.md` | Instructions for AI coding agents (Portuguese) |

### Data and competition rules

This repository contains no competition data. Pets, shelters and donors shown in the app are invented. To train the model, accept the competition rules on Kaggle and run the notebook there. The project never sends automated requests to the PetFinder.my website or app.

### License

Code under [MIT](LICENSE). Written documentation under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). PawDay is an independent hackathon entry and is not an official PetFinder.my product.

---

## Português

> **Status:** em desenvolvimento para o hackathon [PetFinder.my - AI Fur Good](https://www.kaggle.com/competitions/petfinder-ai-fur-good). Ainda não há demonstração no ar. Todo pagamento neste projeto é simulado.

### O problema

Um botão "Doe agora" pede dinheiro sem dizer quanto falta nem o que ele paga. Enquanto isso, quem resgata animais paga comida e cuidados em cada dia que um pet espera por adoção.

### A ideia

O PawDay dá a cada pet uma meta que qualquer pessoa entende: o número de dias que ele deve esperar, vezes o custo de um dia de cuidado.

1. A pessoa que resgatou o pet preenche um formulário curto.
2. Um modelo de machine learning estima quanto tempo ele deve esperar.
3. A estimativa vira uma meta em ringgit da Malásia (RM).
4. Doadores apadrinham dias, de um pet específico ou de quem mais precisa.

Exemplo com um pet inventado: o Bruno deve esperar 40 dias, e um dia de cuidado custa RM 5. A meta dele é RM 200, e uma doação de RM 25 cobre 5 dias.

```mermaid
flowchart LR
    A[Formulário do pet] --> B[Modelo estima a espera]
    B --> C[Dias x custo diário = meta]
    C --> D[Doadores apadrinham dias]
    D --> E[Dinheiro liberado por semana]
```

### O que o modelo faz

- **Dados:** [PetFinder.my Adoption Prediction](https://www.kaggle.com/competitions/petfinder-adoption-prediction), 14.993 perfis de pets com resposta conhecida.
- **Alvo:** quanto tempo o pet esperou depois do anúncio, em cinco faixas; a última reúne os pets ainda sem adoção após 100 dias.
- **Validação:** anúncios da mesma pessoa nunca aparecem no treino e no teste ao mesmo tempo. Todo modelo é comparado com regras simples.
- **No produto:** a estimativa define a meta de cada pet e decide para onde vão as doações "para quem mais precisa".
- **Custo:** o modelo treinado é um arquivo pequeno que roda no navegador do visitante, sem serviço de IA pago.

Os resultados, a análise de erro e as limitações serão publicados aqui junto com o notebook final.

### Proteções

- As metas são recalculadas no servidor e têm um valor máximo.
- O dinheiro é liberado uma semana por vez, depois que o responsável confirma que o pet ainda espera. Se a adoção acontece antes, os dias restantes vão para o próximo pet.
- As doações têm valor mínimo, limite de tentativas e proteção contra clique repetido.
- O modelo estima uma espera. Ele não prevê a data da adoção, e apadrinhar um pet não acelera a adoção.

### Como rodar

Você precisa do [Docker](https://www.docker.com/) e da versão do Node.js indicada em `.nvmrc`. O GitHub Codespaces já vem com Docker.

```bash
git clone https://github.com/DanielznRtm/pawday.git
cd pawday
npm install
npm run dev
```

Depois abra `http://localhost:3000`. Rode os testes com `npm test`.

### Mapa do repositório

| Pasta       | O que tem dentro                                             |
| ----------- | ------------------------------------------------------------ |
| `app/`      | Páginas e rotas da API (Next.js)                             |
| `models/`   | Regras de negócio: estimativa da espera, divisão das doações |
| `ml/`       | Notebook, modelo exportado e ficha do modelo                 |
| `infra/`    | Banco de dados local e migrações                             |
| `tests/`    | Testes automatizados                                         |
| `AGENTS.md` | Instruções para agentes de IA                                |

### Dados e regras da competição

Este repositório não contém dados da competição. Os pets, abrigos e doadores que aparecem no site são inventados. Para treinar o modelo, aceite as regras da competição no Kaggle e rode o notebook por lá. O projeto nunca envia requisições automáticas ao site ou ao aplicativo do PetFinder.my.

### Licença

Código sob [MIT](LICENSE). Documentação escrita sob [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.pt-br). O PawDay é um projeto independente de hackathon e não é um produto oficial do PetFinder.my.
