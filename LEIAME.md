# Agronexo: código do protótipo

Painel para cooperativas e associações da agricultura familiar. Ele liga a produção dos cooperados às demandas de mercado (PNAE, PAA, compradores institucionais e privados).

## Arquivos

| Arquivo | O que tem |
|---|---|
| `index.html` | Estrutura da página: menu lateral, barra superior e área de conteúdo |
| `estilo.css` | Visual no padrão do Manual da Marca Instituto Meio 2026: cores, tipografia (Urbanist e Sora), modo escuro |
| `app.js` | Todo o sistema: dados de exemplo, telas, regras (alocação, cotas, rateio), importação, exportação e IA |

Para ver o sistema, abra o `index.html` no navegador. Não precisa de instalação nem de compilação: é JavaScript puro, sem framework.

## Bibliotecas externas (carregadas sob demanda, via cdnjs)

- **pdf.js 3.11.174**: lê o PDF de contratos, ordens de serviço e cotações.
- **SheetJS (xlsx) 0.18.5**: importa e exporta planilhas.
- **Google Fonts**: Urbanist e Sora.

## O que depende do Claude e precisa ser trocado

O protótipo roda dentro do Claude e usa quatro serviços dele pela chamada `window.claude.use(...)`. Fora do Claude, cada chamada devolve `null`. A página continua funcionando com os dados de exemplo, mas sem esses recursos:

| Serviço | Onde está em `app.js` | Para que serve | O que usar num servidor próprio |
|---|---|---|---|
| `db` | bloco "Banco de dados" (funções `dbInit`, `dbSync`, objeto `COLS`) | Salvar cooperados, produção, vendas, compras, clientes e configurações | Uma API com banco (PostgreSQL, Firebase, Supabase…). `COLS` lista as coleções e o formato de cada registro |
| `sample` | variável `SAMPLE` (`ctLer`, `buscarOps`, `gerarSegmentos`, `escreverMsg`) | IA: ler contratos, buscar oportunidades, sugerir perfis de compradores e escrever mensagens | Uma chamada à API da Anthropic pelo seu servidor. Os prompts já estão no código |
| `assets` | variável `ASSETS` | Guardar os PDFs anexados às vendas | Armazenamento de arquivos (S3, Google Cloud Storage…) |
| `downloads` | variável `DOWNLOADS` (`salvarXlsx`, `baixarPlanilha`) | Baixar as planilhas exportadas | Um download comum do navegador (`<a download>` com um Blob) |

O serviço `user` só confere se quem está vendo pode editar. Num sistema próprio, isso vira o login e os perfis de acesso.

## Organização de `app.js`

1. **Menu e dados de exemplo:** `MODULES`, `PRODUTOS`, `COOP`, `PRODUCAO`, `VENDAS`, `COMPRAS` e assim por diante.
2. **Telas:** cada item do menu é uma função em `V`, como `V.cooperados`, `V.vendas` e `V.financeiro`. A função `render()` desenha a tela da rota atual, indicada pelo `#` do endereço.
3. **Regras principais:**
   - `autoAloc`: divide a demanda entre os cooperados, na proporção do que cada um tem disponível;
   - `avail` e `usedElsewhere`: calculam a capacidade livre;
   - `cotaInfo`: situação da cota-parte;
   - `comprasDevidas`: rateio das compras coletivas.
4. **Importação e exportação:** `planilha`, `lerAbas`, `impPlano`, e as funções que começam com `cliImp`.
5. **Banco de dados:** fica no fim do arquivo.

Todos os dados da versão atual são de exemplo.
