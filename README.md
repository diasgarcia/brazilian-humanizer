<p align="center">
  <img src="assets/mascot.png" alt="Mascote do Brazilian Humanizer" width="180" />
</p>

# Brazilian Humanizer

Uma agent skill que reescreve textos em português brasileiro com cara de IA para que soem naturais e diretos, sem mudar o sentido original.

```bash
npx skills add freitasbtw/brazilian-humanizer
```

Se você não usa terminal, abra [SKILL.md](SKILL.md), copie o conteúdo para o seu chat e cole o seu texto logo abaixo.

## Por que existe

A maioria das skills de humanização foca em inglês. Quando modelos escrevem em português brasileiro, além dos padrões globais (listas forçadas de três itens, travessões em excesso, aberturas de chatbot), aparecem vícios próprios do PT-BR:

- Traduções literais do inglês ("dar um mergulho profundo", "virada de jogo", "sem costura", "capacitar usuários").
- Gerúndios vazios no fim da frase ("garantindo maior eficiência", "refletindo o compromisso").
- Vocabulário repetitivo ("crucial", "cenário", "ecossistema", "potencializar", "alavancar", "robusto", "jornada").
- Excesso de "além disso", "no entanto", "vale ressaltar que" e repetição desnecessária de pronome sujeito.

O `brazilian-humanizer` reúne 25 padrões pensados para texto em português brasileiro e preserva fatos, números, citações e o tom de quem escreveu.

## Exemplos

| Antes | Depois |
|---|---|
| Estamos empolgados em anunciar uma maneira fluida e inovadora de gerenciar sua assinatura. Com apenas alguns cliques, você agora pode pausar seu plano por até três meses. | Agora você pode pausar sua assinatura por até três meses. |
| Não é apenas um editor que abre em menos de um segundo. É uma virada de jogo que potencializa sua jornada criativa e exporta sem travar, garantindo resultados incríveis. | O editor abre em menos de um segundo e exporta sem travar. |
| Um erro foi cometido no sistema e uma cobrança duplicada foi gerada. O estorno já foi providenciado. | Cobramos você duas vezes por erro nosso. Já estornamos o valor extra. |
| A receita cresceu 18% no terceiro trimestre, destacando a forte execução do time e refletindo o aumento da demanda. | A receita cresceu 18% no terceiro trimestre. |
| Ótima pergunta! Aqui está o resumo. O prazo mudou para quinta-feira. Me avise se quiser que eu aprofunde algum ponto! | O prazo mudou para quinta-feira. |

Quando o texto já soa natural, a skill deixa como está:

> Gostei do protótipo, mas o cadastro ainda dá umas voltas a mais.

## Como usar

Depois de instalar a skill, peça ao agente para revisar ou reescrever um rascunho:

```text
Humanize este texto:

É importante destacar que a nossa solução oferece um ecossistema robusto
para otimizar o seu fluxo de trabalho — garantindo mais produtividade,
clareza e eficiência no dia a dia.
```

Você também pode escolher o modo de trabalho:

| Modo | O que faz |
|---|---|
| Humanizar (padrão) | Devolve apenas o texto reescrito. |
| Escrever | Cria um texto novo a partir de um briefing já sem vícios de IA e sem inventar fatos. |
| Auditar | Aponta os trechos problemáticos e o motivo, sem alterar arquivos. |
| Limpar marcas invisíveis | Remove caracteres Unicode ocultos (`zero-width space`, BOM, hífen suave) sem mexer no estilo. |

A skill também edita arquivos Markdown, documentação ou páginas de produto preservando blocos de código, comandos e URLs.

## Verificação automática (opcional)

O repositório inclui `scripts/check.mjs` em Node.js puro (zero dependências). Agentes com acesso a terminal rodam o script automaticamente antes e depois de editar, mas você também pode usar direto no terminal:

```bash
# Auditar um arquivo
node scripts/check.mjs caminho/do/texto.md

# Saída estruturada em JSON
node scripts/check.mjs caminho/do/texto.md --json

# Remover caracteres Unicode invisíveis
node scripts/check.mjs caminho/do/texto.md --clean
```

Quem usa a skill colando `SKILL.md` em chat web não precisa rodar nada: as regras funcionam do mesmo jeito sem o script.

## Instalação

### Via CLI (`skills`)

```bash
npx skills add freitasbtw/brazilian-humanizer
```

### Claude Code

```bash
git clone https://github.com/freitasbtw/brazilian-humanizer.git ~/.claude/skills/brazilian-humanizer
```

### Cursor, Codex e outros agentes compatíveis com Agent Skills

Copie a pasta do repositório (ou apenas o arquivo `SKILL.md`) para o diretório de skills do seu projeto ou usuário, como `.cursor/skills/brazilian-humanizer/SKILL.md` ou `.agents/skills/brazilian-humanizer/SKILL.md`.

## Os 25 padrões cobertos

**A. Encenação em vez de dizer o ponto**
1. "Não apenas X, mas Y"
2. Frases de efeito no fim e moral da história
3. Frases que fingem profundidade
4. Aquecimento antes do ponto
5. Discutir com ninguém

**B. Ritmo mecânico e pontuação de IA**
6. Listas forçadas de três itens
7. Travessões, meias-riscas e parênteses no lugar deles
8. Dois-pontos como conector no meio da frase
9. Escala falsa "de X a Y"
10. Qualificadores empilhados e voz passiva evasiva
11. Frases longas demais e excesso de advérbios

**C. Vocabulário de IA e tradução literal do inglês**
12. Vocabulário clichê de IA em português brasileiro
13. Calques e traduções literais do inglês
14. Gerúndios vazios no fim da frase
15. Fugir de "é" e "tem"
16. Importância inflada e linguagem de panfleto
17. Autoridade emprestada e conexões vagas
18. Um nome por coisa
19. Metáforas abstratas e frases genéricas

**D. Formatação mecânica**
20. Negrito decorativo e listas com rótulo repetitivo
21. Títulos decorativos, Title Case e emojis de enfeite
22. Aspas, setas e frases incompletas

**E. Restos de chat e erro de leitor**
23. Resíduos de chatbot
24. Repetir o título na primeira frase e narrar o documento
25. Explicar de novo o que o leitor já sabe

## Licença

[MIT](LICENSE)
