# Human Capital Business Simulator
Gabriel Santa Rosa · Applied AI Portfolio

[Português](#português) · [English](#english)

## Português
Uma aplicação autoral para comparar decisões de contratação, retenção e produtividade em **Aurora Serviços**, uma operação fictícia. Em cada cenário, o plano e a base enfrentam as mesmas condições de mercado por 12 meses. A capacidade limita o atendimento, que determina a receita; o resultado operacional inclui folha, custos não laborais e custos da decisão. A ponte concilia a variação de resultado até a última linha.

**Experimente:** abra `index.html` em um navegador. Não requer login, servidor, modelo, chave ou instalação. Escolha um plano, compare o atendimento e a margem e confronte a escolha nos três cenários de mercado. Os controles partem de premissas didáticas e não representam estimativas de mercado.

Exemplo reproduzível, mercado de referência, premissas padrão:

| Plano | Pedidos não atendidos | Resultado operacional | Margem |
|---|---:|---:|---:|
| Operação atual | 6.803 | R$ 1.529.628 | 9,6% |
| Retenção | 1.723 | R$ 1.489.808 | 8,8% |
| Produtividade | 1.758 | R$ 1.973.568 | 11,7% |
| Contratação acelerada | 0 | R$ 633.253 | 3,7% |

A perda de margem na retenção é um resultado intencional das premissas, não um erro nem uma conclusão generalizável. O plano de produtividade não modela restrições de investimento, risco de adoção ou qualidade do serviço.

## English
Compare hiring, retention and productivity decisions in **Aurora Services**, a fictional business. Each plan and its baseline face the same market conditions over 12 months. Capacity limits orders served, which determines revenue. Operating profit includes payroll, non-labor and intervention costs. The profit bridge reconciles both outputs.

**Try it:** open `index.html` in a browser and switch to English. No registration, API key, live model, server or installation. Use the monthly CSV to inspect assumptions and calculations. The stress cases are not probability estimates.

## Reproduzir / Reproduce
```sh
node build.cjs
node --test model.test.cjs
```

- `model.cjs`: deterministic engine; reusable from Node and browser.
- `app.js`: bilingual UI, comparison, sensitivity and CSV.
- `template.html`: responsive shell.
- `index.html`: portable self-contained build; copy the file to any static host. No external dependencies, analytics, API or assets.
- `model.test.cjs`: hand-calculated fixtures, identities, invariants, stress cases and validation.

Illustrative scenarios only. No client data, applicant/employee scoring, market forecast, causal claims or proprietary ValoraLab material. Monthly exits are modeled as expectations, so headcounts can be fractional. The model assumes fixed prices and unit costs, applies a common demand curve to both plans and does not carry unmet demand forward. It is not a cash-flow engine or a forecast calibrated on real operations. No generative model is used.


[Demo no GitHub Pages / GitHub Pages demo](https://gsasr.github.io/human-capital-business-simulator/)

### Meta de serviço / Service target

Na última simulação, mantenha orçamento, contratações, retenção e mercado fixos. A busca varia somente o ganho de produtividade entre 0% e 30%, em passos de 1 ponto percentual. O primeiro valor que supera o resultado operacional de referência e atinge a meta anual sem arredondamento aparece em destaque. Uma faixa sem solução é um resultado válido. A simulação não estima o custo necessário para obter o ganho.

The search holds budget, hiring, retention and market assumptions fixed. It reports the first productivity gain on a 0–30% grid (one percentage point steps) that raises operating profit relative to the baseline and meets the unrounded annual service target. This is a sensitivity check, not an estimate of the cost of achieving that gain.
