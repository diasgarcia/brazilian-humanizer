import assert from "node:assert/strict";
import test from "node:test";
import { analyzeText, cleanInvisible } from "../scripts/check.mjs";

test("detecta padroes tipicos de IA em PT-BR", () => {
  const slop = [
    "## 🚀 Como Aumentar Suas Vendas Online",
    "",
    "Ótima pergunta! É importante destacar que nossa solução — construída no coração do ecossistema digital — não é apenas uma ferramenta rápida, mas uma virada de jogo crucial, garantindo resultados incríveis.",
    "",
    "- **Velocidade:** A velocidade é maior.",
    "- **Clareza:** A clareza aumentou.",
    "- **Escala:** A escala melhorou.",
  ].join("\n");

  const res = analyzeText(slop);
  assert.equal(res.passed, false);
  assert.ok(res.counts.critica >= 2, "esperava travessao e residuo de chatbot");
  assert.ok(res.counts.alta >= 4, "esperava emoji, title case, aquecimento, contraste e calque");
  assert.ok(res.counts.media >= 2, "esperava gerundio, vocabulario e bullets com rotulo");
});

test("nao gera falso positivo em texto natural em PT-BR", () => {
  const human = [
    "## Como atualizamos o painel de cobranças",
    "",
    "No mês passado, vários clientes reclamaram que o PDF demorava para abrir no celular.",
    "Reduzimos o peso das imagens de 3 MB para 180 KB e trocamos a fonte embutida.",
    "Entre 2024–2026 o tempo médio caiu de 4 segundos para menos de 1 segundo.",
    "",
    "```bash",
    "npx skills add freitasbtw/brazilian-humanizer --list",
    "```",
  ].join("\n");

  const res = analyzeText(human);
  assert.equal(res.passed, true);
  assert.equal(res.counts.critica, 0);
  assert.equal(res.counts.alta, 0);
});

test("detecta e limpa caracteres Unicode invisiveis", () => {
  const dirty = "Texto\u200B com\uFEFF marca\u00AD invisível\u202Faqui.";
  const res = analyzeText(dirty);
  assert.equal(res.passed, false);
  assert.equal(res.counts.critica, 1);

  const cleaned = cleanInvisible(dirty);
  assert.equal(cleaned, "Texto com marca invisível aqui.");
  assert.equal(analyzeText(cleaned).counts.critica, 0);
});

test("protege citacoes diretas entre aspas", () => {
  const withQuote =
    'O entrevistado disse: "Essa mudança é uma virada de jogo crucial para o ecossistema."';
  const res = analyzeText(withQuote);
  assert.equal(res.passed, true);
  assert.equal(res.counts.critica, 0);
  assert.equal(res.counts.alta, 0);
});
