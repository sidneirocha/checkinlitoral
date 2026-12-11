# Checkin Litoral · Guia do Hóspede

**Versão de referência: 4.4.0 · Handoff para Codex**

Guia universal de hospedagem e turismo de Santos, em React + Tailwind CSS. O código funcional e os assets da versão 4.4 foram preservados; este pacote acrescenta documentação para continuidade.

## Começar no Mac

```bash
cd checkin-litoral-codex
# Se usar nvm: nvm use 22
npm install
npm run dev
```
Abra a URL indicada pelo Vite (normalmente `http://localhost:5173`). Para compilar:

```bash
npm run build
npm run preview
```
Publique o conteúdo de `dist/` em hospedagem estática, após a validação. Configure a URL pública real para compartilhar o guia por QR. Não publique `docs/` ou o repositório inteiro.

## Estrutura

```text
AGENTS.md                 # instruções persistentes para Codex
src/main.jsx              # páginas, dados, componentes, navegação e lógica
src/style.css             # identidade, responsividade e microinterações
public/assets/            # SVG, imagens WebP e biblioteca QR local
index.html                # entrada Vite
vite.config.js            # base relativa para deploy
tailwind.config.js        # tokens de design
postcss.config.js         # pipeline CSS
package.json             # dependências e scripts
.nvmrc                   # Node 22 recomendado
.gitignore               # dependências, build e arquivos locais
docs/HANDOFF.md           # contexto, arquitetura, decisões e pendências
docs/QA.md                # roteiro de testes
docs/preview-v4.4.html     # prévia HTML autocontida (referência)
docs/previews/            # capturas de desktop e mobile
```

## Estado da entrega

- Código e recursos locais da v4.4 preservados sem alterações funcionais nesta etapa.
- A prévia HTML foi testada na etapa anterior em Chromium; a compilação do projeto Vite ainda precisa ser confirmada em seu ambiente. O pacote não inclui `node_modules`, `dist` nem lockfile inventado. Gere `package-lock.json` com `npm install` e versiona-o após verificar o build.
- Teste em iOS e Android físicos antes de publicar.
- A rede e a senha Wi-Fi estão no código e na prévia. Trate o pacote como privado; confira a política de acesso dos hóspedes. Acesse `docs/QA.md` para os demais cuidados.

## Continuar com Codex

Abra a pasta extraída (não apenas o HTML) no editor ou no Codex. Use `AGENTS.md` como fonte de requisitos e `docs/HANDOFF.md` para o estado do produto. O primeiro pedido sugerido está no final do handoff.
