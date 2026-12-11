# Checkin Litoral — instruções para agentes de código

## Objetivo
Manter e evoluir o guia universal de hóspedes da Checkin Litoral, um app de páginas independentes (não uma landing page). Base funcional: v4.4. Trabalhe incrementalmente; não reescreva a interface nem remova funcionalidades sem solicitação.

## Stack e comandos
- React 18, Vite 6, Tailwind CSS 3, CSS customizado; JavaScript/JSX, sem backend.
- Node 22 recomendado (`.nvmrc`). Execute `npm install`, `npm run dev`, `npm run build`, `npm run preview`.
- O entry point é `src/main.jsx`; estilos em `src/style.css`; assets locais em `public/assets/`.
- `vite.config.js` usa `base: './'`. Preserve compatibilidade com hospedagem estática em subdiretório e navegação por hash.
- O HTML em `docs/preview-v4.4.html` é uma referência histórica autocontida, não o código-fonte do app. Não use como arquivo de edição principal.

## Requisitos de produto (não regredir)
- Rotas: Início (#inicio), Guia (#guia), Santos (#santos), Saída (#saida), Anfitriã (#aline); Wi-Fi (#wifi) acessível pelo início e guia.
- Não voltar a incluir dados particulares de um apartamento (capacidade, camas, endereço do imóvel etc.). Orientações de edifício e rede devem indicar que variam conforme o imóvel.
- Guia com pesquisa sem distinção de acentos e categorias; página Santos com 16 atrações e 11 comércios, filtros e links de mapas; perfil de Aline, cinco telefones, WhatsApp e avaliação Google.
- Checklist com persistência local. Preservar a chave `checkin-universal-checkout-v4` ou implementar migração consciente.
- QR de Wi-Fi e QR de compartilhamento gerados localmente, sem API externa. Preservar licença e margem branca de quatro módulos. QR de compartilhamento deve usar a URL pública real, nunca localhost ou caminho file://.
- Não inventar avaliações, horários, telefones ou dados de atrações. Se atualizar, conferir fontes oficiais.

## Design e UX
- Logo original em `public/assets/logo.svg`; favicon oficial em `favicon.svg`. Não redesenhar. Header com logo branco, pequeno e verdadeiramente centralizado; ícones laterais brancos.
- Laranja oficial do logo #E9521E; amarelo #FBBC3D; laranja complementar #F97316. Variações escuras apenas para acessibilidade (ação #B63A13, seleção #A3310E). Não usar texto preto sobre laranja no menu; fundo dos itens inativos deve permitir contraste mínimo de 4,5:1 para texto branco pequeno.
- Splash sem vídeo e sem logotipo duplicado: somente o símbolo branco transparente (`favicon-white.svg`), fotografia local, entrada animada e opção de pular. Não alterar o favicon da aba.
- Mobile-first com áreas de toque de pelo menos 44 px, inputs de pelo menos 16 px, safe-area, feedback de pressão de 120 ms, navegação ~210 ms, entrada de página 220 ms, bottom sheet ~240 ms; respeitar `prefers-reduced-motion`.
- Mobile com menu inferior fixo, chips deslizáveis, compartilhamento em bottom sheet e gesto de fechamento na alça; não interceptar a rolagem vertical. Desktop com grid fluido e largura útil, sem simular tela estreita de celular.
- Não remover ou esconder foco de teclado. Manter textos de pesquisa escuros, aria-labels e feedback de erros.
- Fotos locais; a imagem atual da Ponta da Praia é uma imagem gerada por IA, não uma fotografia documental. Não alegar que é uma foto real do local. Preservar créditos existentes nas demais fotos e confirmar direitos de uso antes de publicar.

## Antes de concluir qualquer alteração
1. Leia `README.md` e `docs/HANDOFF.md`.
2. Verifique mudanças com `npm run build`; use o servidor Vite e teste no navegador.
3. Execute o checklist em `docs/QA.md`, incluindo mobile estreito e desktop.
4. Não exponha senhas de Wi-Fi em repositório público ou logs. A base contém a rede/senha fornecida e o QR correspondente para uso pelos hóspedes; antes de publicar, confirmar estratégia de acesso. Nunca trate uma variável de ambiente Vite como segredo de frontend.
5. Resuma arquivos alterados, testes efetuados e limitações. Não afirme testes que não executou.
