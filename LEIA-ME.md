# Briefings IVUS (site estático)

Cada briefing é um arquivo de perguntas em `data/` e uma pasta com um `index.html` igual.
Páginas:
- `/orcamento/` : pedido de orçamento em 2 etapas. Primeiro nome, WhatsApp e e-mail (já são enviados para você ao clicar em Enviar), depois a pergunta "o que você precisa", que pode ser pulada. Ao terminar, oferece o briefing comercial já com os dados preenchidos.
- `/privacidade/` : Política de Privacidade (troque `[CNPJ DA IVUS MARKETING]` pelo seu CNPJ e peça revisão de um advogado antes de publicar).
- `/briefing-comercial/` : perguntas que definem o preço, com blocos por serviço.
- `/briefing-execucao/?servicos=instagram,gestao,marca,site,video,pecas` : briefing depois do contrato. Use só os serviços fechados, por exemplo `?servicos=marca,site`. Também aceita nome e WhatsApp: `&responsavel=Ana&whatsapp=31999999999&empresa=ACME`.

## 1. Ligar o recebimento das respostas (2 minutos)
1. Entre em web3forms.com e informe o e-mail que vai receber os briefings. Eles enviam uma chave (Access Key) por e-mail.
2. Abra os 3 arquivos `data/*.js` e troque `COLE_AQUI_A_CHAVE_DO_WEB3FORMS` pela chave.
Cada resposta chega por e-mail com todas as perguntas e respostas. Se preferir outro serviço, o envio fica no final de `assets/form.js`.

## 2. Subir no GitHub e no Cloudflare
1. Crie um repositório e envie todo o conteúdo desta pasta.
2. No Cloudflare: Workers e Pages > Create > Pages > Connect to Git > escolha o repositório.
3. Build command: vazio. Build output directory: `/` (raiz). Deploy.
4. Em Custom domains, aponte um subdomínio (ex.: briefing.seudominio.com.br).

## 3. Criar outro briefing (comercial, outro serviço)
1. Copie `data/briefing-comercial.js`, `data/briefing-execucao.js` e `data/orcamento.js` para `data/novo-nome.js` e troque `id`, textos, `ident`, `sections`.
2. Copie a pasta `estruturacao-instagram/` para `novo-nome/` e ajuste a linha do `<script src="../data/...">`.
O visual, a barra de progresso, o salvamento automático e o envio vêm prontos.

Os briefings não são indexados pelo Google (noindex e robots.txt).

## Perguntas que aparecem conforme o serviço
No briefing comercial, cada bloco de serviço tem `when: "nome exato da opção marcada na pergunta 6"`. Se mudar o nome de uma opção, mude o `when` igual.

## Rastrear de qual botão o cliente veio
Todo botão do site que leva ao orçamento usa um endereço com `?origem=`, e o e-mail recebido traz a linha "Origem do contato":
- botão do topo: `/orcamento/?origem=botao-topo`
- botão do início: `/orcamento/?origem=botao-hero`
- dúvida "Quanto custa?": `/orcamento/?origem=duvida-quanto-custa`
Quem chega sem origem aparece como "direto". O e-mail também traz de qual página ele veio, quando o navegador informa.
Cada contato gera até 2 e-mails: um com os dados de contato (etapa 1 de 2) e outro com o que a pessoa precisa (etapa 2 de 2). Se ela parar na etapa 1, você já tem o contato.

## Planilha com as respostas (opcional, recomendado)

As respostas continuam chegando por e-mail (Web3Forms) e, se você ligar a planilha, também caem numa planilha do Google, uma linha por envio, para o painel ler.

1. Crie uma planilha nova no Google Planilhas (nome sugerido: IVUS Respostas).
2. Vá em Extensões > Apps Script, apague o que estiver lá e cole o conteúdo de `apps-script/Code.gs`. Salve.
3. Clique em Implantar > Nova implantação > Tipo: App da Web. Em "Executar como" deixe "Eu" e em "Quem tem acesso" escolha "Qualquer pessoa". Implante e autorize quando o Google pedir.
4. Copie a URL que termina em `/exec`.
5. Cole essa URL no campo `sheetUrl` dos três arquivos da pasta `data/` (orcamento.js, briefing-comercial.js e briefing-execucao.js), no lugar de `COLE_AQUI_A_URL_DO_APPS_SCRIPT`.
6. No painel, em Configurações, cole o link da planilha.

Isso é feito uma vez só, não por cliente. A URL fica visível no código do site, então alguém poderia mandar linhas falsas para a planilha. O campo escondido anti-robô já filtra a maior parte, e você pode apagar linhas indesejadas direto na planilha.
