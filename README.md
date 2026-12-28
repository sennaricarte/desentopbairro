# Desentop Bairro — desentopbairro.com.br

Site em **Astro 7** (estático), reconstruído a partir do backup WordPress/Elementor de 21/09/2026.

## Comandos

```bash
npm install
npm run dev        # desenvolvimento
npm run build      # gera dist/
npm run validate            # QA pós-build (title, description, H1, canonical, JSON-LD, links, termos proibidos, telefone único)
```

## Estrutura

- `src/config/site.ts`: NAP (nome e telefone) em um único lugar.
- `src/content/paginas/*.md`: todas as páginas (schema Zod em `src/content.config.ts`).
- `src/pages/[slug].astro`: template único; `index.astro` é a home.
- `vercel.json`: redirects 301 das URLs antigas, headers de segurança e cache.
- URLs antigas dos serviços foram **mantidas** (sem perda de autoridade).

## Redirects 301 (vercel.json)

| Antiga | Nova |
| --- | --- |
| /desentupidora-em-sao-paulo-sp/ | / |
| /regioes-atendidas/, /cidades-atendidas/ (duplicadas) | /areas-atendidas/ |
| 2 posts de Registro (duplicados) | /desentupidora-registro-sp/ |
| /privacy-policy/ | /politica-de-privacidade/ |
| /sitemap_index.xml, /wp-sitemap.xml etc. | /sitemap-index.xml |

Configure o redirecionamento **www → apex** em *Vercel > Domains* (o status é definido ali, não no vercel.json).

## Medição (GTM/GA4)

O código do Google Tag Manager está pronto (`src/components/ConsentGtm.astro`), com banner de consentimento LGPD e eventos `click_whatsapp` / `click_telefone` no `dataLayer`. Ele fica **inativo** até a ativação:

1. Na Vercel, definir a variável de ambiente pública `PUBLIC_GTM_ID` com o ID real do contêiner (formato `GTM-` seguido de letras e números; valor inválido ou placeholder é ignorado e nada carrega) e fazer um novo deploy.
2. No GTM, criar a tag do GA4 e os acionadores de evento personalizado `click_whatsapp` e `click_telefone`.
3. Publicar o contêiner do GTM.

Sem `PUBLIC_GTM_ID` válido, nenhum script do Google carrega e nenhum banner aparece. Com o ID válido, vale o Consent Mode v2: tudo negado por padrão, GTM só após o aceite, e a revogação pelo link "Cookies" do rodapé nega o consentimento, apaga os cookies `_ga*`/`_gid` e impede o carregamento nas próximas páginas. O Vercel Web Analytics segue ativo como antes.

## Pendências antes de escalar

Confirmado pelo dono em 2026-12-14: atendimento 24 horas todos os dias e cobertura em Registro, nas 16 cidades do Vale do Ribeira listadas e em Itararé. Search Console verificado, sitemap enviado e pedidos de indexação das páginas fora do índice agendados.

1. **Telefone único:** (15) 99778-2797. O site antigo tinha também (11) 96196-3382 e (13) 99777-8162, removidos.
2. **Endereço:** modelo SAB, sem `address` no schema. Se houver endereço real, adicione e cadastre o Perfil da Empresa no Google.
3. **Licenças:** limpa fossa, lamas, poço e resíduos exigem destinação autorizada (órgão ambiental). Confirme as licenças antes de reforçar essas páginas.
4. **Fotos próprias:** o site antigo usava imagens de banco/terceiros e um selo falso "Google 5 estrelas". Nada disso foi reaproveitado. Só a logo foi mantida. Adicione fotos reais de equipe e equipamentos.
5. **Razão social/CNPJ** na política de privacidade e rodapé.
6. **GA4/GTM:** ativar conforme a seção "Medição" acima.

## O que foi removido do site antigo (e por quê)

- Marcas de outra empresa copiadas nos textos ("Desentupimax", "Urgência", "Desentupima").
- Alegações sem prova: "número 1 no Google", "mais bem avaliada", "milhares de clientes", "chegamos em 30 minutos", "não cobramos visita", 15/20/30 anos de experiência (três versões diferentes), "única sem reclamações".
- Placeholders do template Envato ("Time has changed", "Create your own").
- Duplicidade: duas páginas idênticas de regiões/cidades; dois posts de Registro; página de Itararé com ~99 linhas repetidas e keyword stuffing.
<!-- teste de build 2026-12-28 -->
