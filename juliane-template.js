const JULIANE_HTML = `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>CRM - JULIANE</title>
<style>
  :root {
    --bg: #f7f8fb;
    --card: #ffffff;
    --card-border: #e6e8ef;
    --text: #1f2430;
    --muted: #767c8c;
    --accent: #4f6cff;
    --warn-bg: #fff2df;
    --warn-border: #f2a93b;
    --warn-text: #b5720a;
    --ok: #17a869;
    --radius: 12px;
  }
  * { box-sizing: border-box; }
  body {
    margin: 0;
    background: #f2f3f8;
    color: var(--text);
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    padding: 14px;
    overflow-x: hidden;
  }
  h1 { font-size: 21px; margin: 0 0 4px; }
  .sub { color: var(--muted); font-size: 13px; margin-bottom: 14px; }

  .toolbar {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px;
    margin-bottom: 14px;
  }
  .toolbar select { flex: 0 0 auto; width: auto; }
  .topo-linha { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-start; gap: 10px 16px; margin-bottom: 12px; }
  .topo-linha .stats { flex: 1 1 auto; margin-bottom: 0; }
  .acoes-topo { display: flex; flex-wrap: wrap; gap: 6px; align-items: center; justify-content: flex-end; margin-left: auto; }
  .acoes-topo .add-contato-btn { padding: 7px 11px; font-size: 12.5px; }
  .topo-linha .stats { gap: 6px; }
  .topo-linha .stat { padding: 6px 10px; }
  .topo-linha .stat .num { font-size: 15px; margin-right: 3px; }
  .toolbar input[type="text"] { min-width: 200px; }
  input[type="text"] {
    background: #fff;
    border: 1px solid var(--card-border);
    color: var(--text);
    padding: 9px 13px;
    border-radius: var(--radius);
    font-size: 14px;
    flex: 1;
  }
  input[type="text"]:focus { outline: 2px solid var(--accent); outline-offset: -1px; }
  .add-contato-btn {
    background: var(--accent);
    color: #fff;
    border: none;
    padding: 9px 18px;
    border-radius: var(--radius);
    font-size: 14px;
    font-weight: 700;
    cursor: pointer;
    white-space: nowrap;
    box-shadow: 0 2px 6px rgba(79,108,255,0.35);
  }

  .stats { display: flex; gap: 10px; flex-wrap: wrap; margin-bottom: 16px; }
  .stat {
    background: var(--card);
    border: 1px solid var(--card-border);
    border-radius: var(--radius);
    padding: 9px 14px;
    font-size: 12px;
    box-shadow: 0 1px 3px rgba(0,0,0,0.04);
  }
  .stat .num { font-size: 17px; font-weight: 800; margin-right: 4px; }

  .board {
    display: flex;
    gap: 16px;
    overflow-x: auto;
    padding: 6px 6px 22px 6px;
    -webkit-overflow-scrolling: touch;
  }
  .column {
    border-radius: var(--radius);
    min-width: 258px;
    max-width: 258px;
    display: flex;
    flex-direction: column;
    max-height: calc(100vh - 200px);
    border: none;
    box-shadow:
      0 1px 2px rgba(20,20,40,0.04),
      0 10px 24px -6px rgba(20,20,40,0.16),
      0 4px 10px -4px rgba(20,20,40,0.10);
    transform: translateY(0);
    transition: transform 0.25s ease, box-shadow 0.25s ease;
  }
  .column:hover {
    transform: translateY(-5px);
    box-shadow:
      0 2px 4px rgba(20,20,40,0.05),
      0 20px 34px -8px rgba(20,20,40,0.22),
      0 8px 16px -4px rgba(20,20,40,0.14);
  }
  .column.dragover { outline: 2px dashed rgba(0,0,0,0.25); outline-offset: -4px; }
  .column-header {
    padding: 11px 13px;
    font-size: 13px;
    font-weight: 800;
    display: block;
    position: sticky;
    top: 0;
    border-radius: var(--radius) var(--radius) 0 0;
  }
  .column-count {
    background: rgba(255,255,255,0.55);
    font-size: 11px;
    padding: 1px 8px;
    border-radius: 10px;
    font-weight: 700;
  }
  .lupa-filtro-btn {
    background: rgba(255,255,255,0.25);
    border: none;
    border-radius: 6px;
    width: 24px;
    height: 24px;
    font-size: 12px;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .lupa-filtro-btn.ativa {
    background: #fff;
    box-shadow: 0 0 0 2px rgba(255,255,255,0.5);
  }
  .filtro-data-painel {
    background: #fff8e8;
    border-bottom: 1px solid var(--card-border);
    padding: 8px 9px;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 6px;
  }
  .filtro-data-painel label {
    font-size: 10px;
    color: var(--muted);
    font-weight: 700;
    margin: 0;
  }
  .filtro-data-painel input[type="date"] {
    font-size: 11px;
    padding: 3px 5px;
    border: 1px solid var(--card-border);
    border-radius: 6px;
    flex: 1;
    min-width: 90px;
  }
  .limpar-filtro-btn {
    font-size: 10px;
    font-weight: 700;
    color: #e0453f;
    background: none;
    border: 1px solid #e0453f;
    border-radius: 6px;
    padding: 3px 8px;
    cursor: pointer;
    width: 100%;
  }
  .column-cards {
    overflow-y: auto;
    padding: 9px;
    display: flex;
    flex-direction: column;
    gap: 9px;
    flex: 1;
    background: #ffffff;
    border-radius: 0 0 var(--radius) var(--radius);
  }

  .lead {
    background: var(--card);
    border: 1px solid var(--card-border);
    border-left: 4px solid transparent;
    border-radius: 10px;
    padding: 11px;
    cursor: grab;
    box-shadow: 0 1px 3px rgba(0,0,0,0.06);
    position: relative;
  }
  .lead:active { cursor: grabbing; }
  .lead.dragging { opacity: 0.4; }
  .lead.atrasado { border-color: #e0453f !important; background: linear-gradient(180deg, #fdecec, var(--card) 32px); box-shadow: 0 0 0 2px #e0453f33; }
  .lead.recem-adicionado { animation: pulso 1.6s ease-in-out 2; }
  .btn-historico {
    position: absolute;
    top: 8px;
    right: 32px;
    width: 18px;
    height: 18px;
    border-radius: 50%;
    background: #eef0f6;
    color: var(--muted);
    border: 1px solid var(--card-border);
    font-size: 10px;
    font-weight: 800;
    line-height: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
  }
  .btn-historico:hover { background: #e0e4ee; }
  .visitas-box { display: flex; align-items: center; gap: 10px; margin-top: 4px; }
  .vis-btn { width: 38px; height: 38px; border-radius: 10px; border: 1px solid var(--card-border, #d8dce6); background: #fff; font-size: 22px; font-weight: 700; line-height: 1; cursor: pointer; font-family: inherit; }
  .vis-btn:hover { background: #f1f4fb; }
  .vis-num { min-width: 34px; text-align: center; font-size: 26px; font-weight: 800; }
  .vis-txt { font-size: 12.5px; color: #6b7280; }
  .selo-visitas { display: inline-block; margin-top: 5px; font-size: 11px; font-weight: 700; color: #1a56db; background: #e8f0fe; border: 1px solid #c3d7fb; border-radius: 999px; padding: 2px 8px; }
  .btn-editar-contato { font: inherit; font-size: 11.5px; font-weight: 700; margin-left: 8px; padding: 2px 9px; border-radius: 999px; border: 1px solid #c3d7fb; background: #e8f0fe; color: #1a56db; cursor: pointer; }
  .painel-contato { display: none; margin-top: 8px; padding: 10px 12px; border: 1px dashed #c3d7fb; border-radius: 10px; background: #f7faff; }
  .painel-contato .acoes-contato { display: flex; gap: 8px; margin-top: 8px; }
  .painel-contato .aviso-contato { font-size: 12.5px; color: #c0392b; margin-top: 6px; min-height: 16px; }
  .btn-ouro {
    position: absolute;
    top: 8px;
    right: 8px;
    width: 20px;
    height: 20px;
    border-radius: 50%;
    background: #f4f4f6;
    border: 1px solid var(--card-border);
    font-size: 11px;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    filter: grayscale(1);
    opacity: 0.55;
  }
  .btn-ouro.ativo { background: #fff3c4; border-color: #f2c94c; filter: none; opacity: 1; }
  .btn-ouro.modal-versao { position: static; display: inline-flex; margin-left: 6px; vertical-align: middle; }
  .lead.cliente-ouro { border-color: #d4a017 !important; background: linear-gradient(180deg, #ffe58a, var(--card) 90px); box-shadow: 0 0 0 3px #f2c94c; }
  .btn-historico.modal-versao {
    position: static;
    display: inline-flex;
    margin-left: 6px;
    vertical-align: middle;
  }
  @keyframes pulso {
    0%, 100% { box-shadow: 0 1px 3px rgba(0,0,0,0.06); }
    50% { box-shadow: 0 0 0 3px var(--warn-border); }
  }
  .lead-nome { font-size: 13px; font-weight: 700; }
  .lead-meta { font-size: 11px; color: var(--muted); margin-top: 2px; }
  .badge {
    display: inline-block;
    font-size: 10px;
    font-weight: 700;
    padding: 2px 8px;
    border-radius: 10px;
    margin-top: 6px;
    margin-right: 4px;
  }
  .badge.warn { background: var(--warn-bg); color: var(--warn-text); border: 1px solid var(--warn-border); }
  .badge.origem { background: #eef0f6; color: var(--muted); border: 1px solid var(--card-border); }
  .badge.origem-meta { background: #e7efff; color: #2a5bd7; border: 1px solid #b9ccf7; font-weight: 700; }
  .badge-select {
    display: inline-block;
    font-size: 11.5px;
    font-weight: 700;
    padding: 3px 6px;
    border-radius: 10px;
    margin-top: 6px;
    margin-right: 4px;
    background: #eef0f6;
    color: var(--muted);
    border: 1px solid var(--card-border);
    cursor: pointer;
  }

  /* Linha do tempo do card */
  .tl-lista { display: flex; flex-direction: column; gap: 8px; max-height: 270px; overflow-y: auto; padding: 10px; background: #dde1ec; border: 1px solid #c5cbdb; border-radius: 10px; }
  .tl-post { background: #fff; border: 1px solid #e3e6ee; border-radius: 10px; padding: 8px 10px; }
  .tl-post.tl-legado { background: #fbf6ea; border-color: #eadfc4; }
  .tl-cab { display: flex; justify-content: space-between; gap: 8px; font-size: 12px; margin-bottom: 3px; }
  .tl-cab span { color: #767c8c; }
  .tl-txt { white-space: pre-wrap; font-size: 13px; overflow-wrap: anywhere; }
  .tl-sis { font-size: 11.5px; color: #767c8c; padding: 0 4px; overflow-wrap: anywhere; }
  .tl-sis span { opacity: .8; }
  .tl-vazio { font-size: 12.5px; color: #767c8c; text-align: center; padding: 8px; }
  .tl-novo-box { display: flex; flex-direction: column; gap: 6px; margin-top: 8px; }
  .tl-aviso { font-size: 11px; color: #767c8c; }
  .tl-novo-box label { margin-top: 4px; }
  /* Card aberto em 2 colunas: dados à esquerda, linha do tempo no centro */
  .modal.modal-largo:has(> #tl-wrap) { max-width: 1060px; display: grid; grid-template-columns: 350px minmax(0, 1fr); grid-template-rows: minmax(0, 1fr); gap: 22px; max-height: 92vh; overflow: hidden; align-items: stretch; }
  .modal.modal-largo > .mcol-esq { overflow-y: auto; padding-right: 8px; min-height: 0; }
  .modal.modal-largo > #tl-wrap { display: flex; flex-direction: column; min-height: 0; border-left: 1px solid #e3e6ee; padding-left: 22px; }
  .modal.modal-largo #tl-wrap .tl-lista { flex: 1; max-height: none; min-height: 110px; font-size: 14px; }
  .modal.modal-largo > .mcol-esq label { margin: 9px 0 3px; }
  .flash-salvo-grande {
    position: fixed;
    top: 22px;
    left: 50%;
    transform: translateX(-50%) translateY(-16px);
    background: #17a34a;
    color: #fff;
    font-weight: 800;
    font-size: 16px;
    padding: 14px 28px;
    border-radius: 12px;
    box-shadow: 0 10px 28px rgba(23,163,74,0.4);
    z-index: 200;
    opacity: 0;
    pointer-events: none;
    transition: opacity 0.2s ease, transform 0.2s ease;
  }
  .flash-salvo-grande.show { opacity: 1; transform: translateX(-50%) translateY(0); }
  .tl-salvar { display: flex; justify-content: space-between; align-items: center; margin-top: 10px; }
  .tl-salvar .close-btn { width: auto; margin: 0; padding: 11px 30px; }
  .faixa-perdido { background: #b42318; color: #fff; border-radius: 10px; padding: 10px 14px; margin: 0 0 12px; display: flex; flex-direction: column; gap: 2px; align-items: center; text-align: center; }
  .faixa-perdido b { font-size: 14px; letter-spacing: 0.4px; }
  .faixa-perdido span { font-size: 12px; opacity: 0.95; font-weight: 700; }
  .modal.lead-perdido { border-top: 6px solid #b42318; }
  .modal.modal-largo > .mcol-esq .modal-actions { display: block; margin-top: 14px; }
  .modal.modal-largo > .mcol-esq .modal-actions > div { width: 100%; }
  .modal.modal-largo > .mcol-esq .wa-btn,
  .modal.modal-largo > .mcol-esq > .close-btn { display: flex; align-items: center; justify-content: center; width: 100%; box-sizing: border-box; height: 42px; margin: 8px 0 0; padding: 0 14px; }
  .modal.modal-largo > .mcol-esq .saved-flash { display: none; }
  .modal.modal-largo > .mcol-esq .saved-flash.show { display: block; text-align: center; margin: 4px 0 0; }
  .tl-salvar .primary-btn { width: auto !important; margin: 0 !important; padding: 11px 34px; }
  .perdido-bloco { flex: none; background: #fff; border-top: 1px solid #dfe2ea; border-radius: 0 0 var(--radius) var(--radius); max-height: 48vh; overflow-y: auto; position: relative; }
  .column-cards.tem-perdido { border-radius: 0; }
  .perdido-bloco.dragover-p { outline: 2px dashed #b42318; outline-offset: 1px; background: #fdecea; border-radius: 8px; }
  .perdido-topo { position: sticky; top: 0; z-index: 2; display: flex; justify-content: space-between; align-items: center; padding: 11px 14px; font-size: 13px; font-weight: 800; color: #4b5160; background: #eceef3; cursor: pointer; user-select: none; }
  .perdido-topo:hover { background: #e3e6ee; }
  .perdido-topo .perdido-n { background: #e3e6ee; color: #4b5160; border-radius: 99px; padding: 1px 9px; font-size: 11px; }
  .perdido-cards { padding: 9px; display: flex; flex-direction: column; gap: 9px; }
  .perdido-cards .lead { opacity: 0.78; }
  .tag-perdido-antigo { font-size: 10px; color: #b42318; font-weight: 700; margin: 0 0 -5px 4px; }
  .tag-funil-perdido { font-size: 10px; color: #b42318; font-weight: 700; margin: 0 0 -5px 4px; }
  .resumo-perdidos { flex-basis: 100%; background: #fff; border: 1px solid #f0c6c1; border-radius: var(--radius); padding: 10px 14px; font-size: 13px; color: #4b5160; }
  .resumo-perdidos b { color: #b42318; }
  .modal.modal-largo #tl-wrap .tl-txt { font-size: 14px; }
  .modal.modal-largo #tl-wrap #tl-novo { min-height: 84px; max-height: 34vh; resize: none; overflow-y: auto; flex: none; }
  .modal.modal-largo > #tl-wrap { overflow-y: auto; }
  .modal.modal-largo .tl-salvar { position: sticky; bottom: 0; background: #fff; padding: 8px 0 2px; z-index: 2; flex: none; }
  @media (max-width: 860px) {
    .toolbar { flex-wrap: wrap; }
    .toolbar input[type="text"] { flex: 1 1 100%; }
    .topo-linha { flex-direction: column; align-items: stretch; }
    .acoes-topo { margin-left: 0; justify-content: flex-start; }
    .toolbar select { flex: 1 1 100%; max-width: none !important; }
    .modal.modal-largo:has(> #tl-wrap) { display: block; height: auto; max-height: 90vh; overflow-y: auto; max-width: 440px; }
    .modal.modal-largo > .mcol-esq { overflow: visible; padding-right: 0; }
    .modal.modal-largo > #tl-wrap { border-left: 0; padding-left: 0; overflow: visible; display: contents; }
    .modal.modal-largo > .mcol-esq div[style*="flex:1"] { min-width: 0; }
    .modal.modal-largo > .mcol-esq input { min-width: 0; max-width: 100%; }
    .modal.modal-largo #tl-wrap .tl-lista { max-height: 300px; flex: none; }
  }


  .lead-notas {
    margin-top: 8px;
    font-size: 11px;
    color: var(--muted);
    background: #f4f5f9;
    border-radius: 6px;
    padding: 6px 8px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .tarefa-preview {
    margin-top: 6px;
    font-size: 11px;
    font-weight: 700;
    color: var(--warn-text);
  }

  .overlay {
    display: none;
    position: fixed; inset: 0;
    background: rgba(20,20,30,0.45);
    align-items: center;
    justify-content: center;
    z-index: 50;
    padding: 16px;
  }
  .overlay.show { display: flex; }
  .modal {
    background: var(--card);
    border: 1px solid var(--card-border);
    border-radius: var(--radius);
    padding: 20px;
    width: 100%;
    max-width: 420px;
    max-height: 85vh;
    overflow-y: auto;
    box-shadow: 0 10px 40px rgba(0,0,0,0.2);
  }
  .modal h2 { font-size: 17px; margin: 0 0 4px; }
  .modal .lead-meta { margin-bottom: 10px; }
  .modal label { font-size: 12px; color: var(--muted); font-weight: 700; display: block; margin: 12px 0 4px; }
  select, textarea {
    background: #fff;
    border: 1px solid var(--card-border);
    color: var(--text);
    border-radius: 8px;
    padding: 8px 10px;
    font-size: 13px;
    font-family: inherit;
    width: 100%;
  }
  textarea { min-height: 70px; resize: vertical; }
  .modal-actions { display: flex; justify-content: space-between; align-items: center; margin-top: 16px; }
  .wa-btn {
    background: #e3f8ee;
    color: #128a55;
    border: 1px solid #a8ecca;
    padding: 8px 15px;
    border-radius: 8px;
    font-size: 13px;
    font-weight: 700;
    text-decoration: none;
    cursor: pointer;
  }
  .primary-btn {
    background: var(--accent);
    color: #fff;
    border: none;
    padding: 9px 18px;
    border-radius: 8px;
    font-size: 13px;
    font-weight: 700;
    cursor: pointer;
  }
  .close-btn {
    background: #fff;
    border: 1px solid var(--card-border);
    color: var(--muted);
    padding: 8px 15px;
    border-radius: 8px;
    font-size: 13px;
    font-weight: 700;
    cursor: pointer;
  }
  .saved-flash {
    position: fixed;
    top: 26px;
    left: 50%;
    transform: translateX(-50%) translateY(-16px);
    background: #17a34a;
    color: #fff;
    font-size: 16px;
    font-weight: 800;
    padding: 12px 26px;
    border-radius: 12px;
    box-shadow: 0 10px 28px rgba(0,0,0,0.3);
    z-index: 300;
    opacity: 0;
    pointer-events: none;
    transition: opacity .25s ease, transform .25s ease;
  }
  .saved-flash.show { opacity: 1; transform: translateX(-50%) translateY(0); }
  .aviso-modal {
    font-size: 12px;
    border-radius: 8px;
    padding: 9px 11px;
    margin-top: 10px;
    font-weight: 600;
  }
  .aviso-modal.warn { background: var(--warn-bg); color: var(--warn-text); border: 1px solid var(--warn-border); }
  .aviso-modal.ok { background: #e3f8ee; color: #128a55; border: 1px solid #a8ecca; }

  .chip-corretor {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    font-size: 11px;
    font-weight: 700;
    padding: 3px 8px 3px 10px;
    border-radius: 12px;
    border: 1px solid;
    margin-right: 6px;
    margin-bottom: 6px;
  }
  .chip-corretor button {
    background: none;
    border: none;
    color: inherit;
    cursor: pointer;
    font-size: 13px;
    line-height: 1;
    padding: 0 0 0 2px;
    opacity: 0.7;
  }
  .etapas-venda {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    margin-top: 4px;
  }
  .etapa-item {
    display: flex;
    align-items: center;
    gap: 5px;
    font-size: 12px;
    background: #f4f5f9;
    border: 1px solid var(--card-border);
    border-radius: 8px;
    padding: 6px 10px;
    cursor: pointer;
  }
  .etapa-item input[type="checkbox"] {
    width: 15px;
    height: 15px;
    cursor: pointer;
    accent-color: #17a34a;
  }
  .etapa-item.marcada {
    background: #eafcea;
    border-color: #17a34a;
    color: #17a34a;
    font-weight: 700;
  }
  .chip-add {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 22px;
    height: 22px;
    border-radius: 50%;
    background: #eef0f6;
    color: var(--text);
    border: none;
    cursor: pointer;
    font-size: 14px;
    font-weight: 800;
    vertical-align: middle;
  }
</style>
</head>
<body>

<h1 id="titulo-pagina">CRM - JULIANE</h1>
<div class="sub" id="subtitulo-pagina">Mostra só quem chegou de 17/09 pra cá. Quem já tem corretor cai direto na coluna dele; sem corretor, só aparece se já foi repassado pela SDR.</div>

<div class="topo-linha">
<div class="stats" id="stats"></div>
<div class="acoes-topo">
  <button class="add-contato-btn" id="btn-atualizar" style="background:#fff;color:var(--accent);border:1px solid var(--accent);box-shadow:none;">↻ Atualizar</button>
  <button class="add-contato-btn" id="btn-salvar-backup" style="background:#fff;color:#17a34a;border:1px solid #17a34a;box-shadow:none;" title="Salvar backup">💾 Backup</button>
  <button class="add-contato-btn" id="btn-baixar-csv" style="background:#fff;color:#3b6cf0;border:1px solid #3b6cf0;box-shadow:none;" title="Baixar planilha">⬇️ Planilha</button>
  <button class="add-contato-btn" id="btn-analytics" onclick="window.location.href='/analytics?origem=juliane'" style="background:#fff;color:#7c5cff;border:1px solid #7c5cff;box-shadow:none;">📊 Análise</button>
  <button class="add-contato-btn" id="btn-novo-corretor" style="background:#fff;color:#12b76a;border:1px solid #12b76a;box-shadow:none;" title="Adicionar corretor">👤 + Corretor</button>
  <button class="add-contato-btn" id="btn-adicionar">+ Adicionar contato</button>
</div>
</div>

<div class="toolbar">
  <input type="text" id="busca" placeholder="Buscar por nome, WhatsApp ou origem...">
    <select id="filtro-campanha" title="Filtrar por campanha" style="padding:8px 10px;border-radius:8px;border:1px solid var(--card-border);background:var(--card, #fff);color:inherit;font-size:13px;max-width:260px;">
    <option value="">Todas as campanhas</option>
  </select>
  <select id="filtro-periodo" title="Filtrar por período" style="padding:8px 10px;border-radius:8px;border:1px solid var(--card-border);background:var(--card, #fff);color:inherit;font-size:13px;">
    <option value="">Todo o período</option>
    <option value="hoje">Hoje</option>
    <option value="ontem">Ontem</option>
    <option value="7d">Últimos 7 dias</option>
    <option value="30d">Últimos 30 dias</option>
    <option value="mes">Este mês</option>
    <option value="mes_passado">Mês passado</option>
    <option value="custom">Personalizado…</option>
  </select>
  <select id="filtro-periodo-base" title="Qual data usar" style="display:none;padding:8px 10px;border-radius:8px;border:1px solid var(--card-border);background:var(--card, #fff);color:inherit;font-size:13px;">
    <option value="chegada">Pela chegada do lead</option>
    <option value="movimentacao">Pela última movimentação</option>
  </select>
  <span id="periodo-custom" style="display:none;gap:6px;align-items:center;font-size:12px;">
    <input type="date" id="periodo-de" style="padding:6px 8px;border-radius:8px;border:1px solid var(--card-border);"> até
    <input type="date" id="periodo-ate" style="padding:6px 8px;border-radius:8px;border:1px solid var(--card-border);">
  </span>
  <select id="filtro-origem" title="Filtrar por origem" style="padding:8px 10px;border-radius:8px;border:1px solid var(--card-border);background:var(--card, #fff);color:inherit;font-size:13px;">
    <option value="">Todas as origens</option>
    <option value="Meta Ads">📣 Só Meta Ads</option>
    <option value="OLX/Canal Pro">OLX/Canal Pro</option>
    <option value="TikTok">TikTok</option>
    <option value="Patrocinado">Patrocinado</option>
    <option value="Instagram">Instagram</option>
    <option value="Facebook">📘 Facebook</option>
  </select>

  <button type="button" class="add-contato-btn" id="btn-limpar-filtros" style="background:#fff;color:#e0453f;border:1px solid #e0453f;box-shadow:none;">✕ Limpar filtros</button>
</div>

<div class="board" id="board"></div>

<div class="overlay" id="overlay">
  <div class="modal" id="modal"></div>
</div>

<script>
let LEADS_JULIANE = [];
let LEADS_SDR = [];
let ABA_CRM = 'juliane'; // 'juliane' ou 'sdr'
let BUSCA = '';
let FILTRO_ORIGEM = '';
let LEAD_ARRASTADO = null;
let ULTIMO_ADICIONADO_ID = null;
let FILTROS_DATA_COLUNA = {}; // { [coluna]: { de, ate } } — filtro de período por coluna
let COLUNA_FILTRO_ABERTA = null; // qual coluna está com o painel de data aberto agora

function dataDoLeadParaFiltro(lead) {
  return lead.status_alterado_em || lead.distribuido_em;
}

function leadPassaNoFiltroDeData(lead, coluna) {
  const filtro = FILTROS_DATA_COLUNA[coluna];
  if (!filtro || (!filtro.de && !filtro.ate)) return true;
  const dataLead = dataDoLeadParaFiltro(lead);
  if (!dataLead) return false;
  const dia = String(dataLead).slice(0, 10);
  if (filtro.de && dia < filtro.de) return false;
  if (filtro.ate && dia > filtro.ate) return false;
  return true;
}

function alternarFiltroData(coluna) {
  COLUNA_FILTRO_ABERTA = COLUNA_FILTRO_ABERTA === coluna ? null : coluna;
  render();
}

function definirFiltroData(coluna, campo, valor) {
  if (!FILTROS_DATA_COLUNA[coluna]) FILTROS_DATA_COLUNA[coluna] = { de: '', ate: '' };
  FILTROS_DATA_COLUNA[coluna][campo] = valor;
  render();
}

function limparFiltroData(coluna) {
  delete FILTROS_DATA_COLUNA[coluna];
  COLUNA_FILTRO_ABERTA = null;
  render();
}

function leadsAtivos() {
  return ABA_CRM === 'sdr' ? LEADS_SDR : LEADS_JULIANE;
}

// ─── PERDIDOS: cada coluna tem uma aba retrátil "Perdidos" ─────────
// Na visão da SDR o "funil" é a coluna da SDR (campo status); na visão por corretor o "funil"
// é a etapa do corretor (status_corretor) do lead.
const ETAPAS_NOVAS = ['Novo', 'Conexão', 'Qualificação', 'Atendimento', 'Visita', 'Aprovação / Proposta', 'Fechamento', 'Venda'];
// Funil da Cyda (locação) — dez/2026. Os nomes antigos ficam em MAPA_PARA_LOCACAO só pra exibir cards que ainda não foram migrados.
const ETAPAS_ANTIGAS = ['Novo Lead', 'Em Atendimento', 'Visita Agendada', 'Análise Cadastral', 'Contrato Assinado', 'Locação Futura', 'Desistência / Já Alugou', 'Venda'];
const MAPA_PARA_LOCACAO = { 'Aluguel': 'Novo Lead', 'Novo': 'Novo Lead', 'Reaquecido': 'Em Atendimento', 'Conexão': 'Em Atendimento', 'Aguardando retorno': 'Em Atendimento', 'Qualificação': 'Em Atendimento', 'Atendimento': 'Em Atendimento', 'Em negociação': 'Em Atendimento', 'Visita': 'Visita Agendada', 'Aguardando documentação': 'Análise Cadastral', 'Aguardando aprovação': 'Análise Cadastral', 'Aprovação / Proposta': 'Análise Cadastral', 'Aprovado': 'Análise Cadastral', 'Fechamento': 'Análise Cadastral', 'Visita Futura': 'Locação Futura' };
const CORRETORES_FUNIL_ANTIGO = ['cyda', 'cida'];
const MAPA_ETAPA_ANTIGA_NOVA = { 'Reaquecido': 'Conexão', 'Aguardando retorno': 'Conexão', 'Aguardando documentação': 'Aprovação / Proposta', 'Aguardando aprovação': 'Aprovação / Proposta', 'Aprovado': 'Fechamento', 'Em negociação': 'Fechamento', 'Aluguel': 'Novo', 'Novo Lead': 'Novo', 'Em Atendimento': 'Atendimento', 'Visita Agendada': 'Visita', 'Visita Futura': 'Conexão', 'Locação Futura': 'Conexão', 'Desistência / Já Alugou': 'Novo', 'Análise Cadastral': 'Aprovação / Proposta', 'Contrato Assinado': 'Venda' };
const ROTULOS_ETAPA_NOVA = { 'Novo': 'Novo / Triagem', 'Visita': 'Visita / Apresentação', 'Venda': 'Venda!' };
function funilAntigoDe(nome) {
  const n = String(nome || '').trim().toLowerCase().normalize('NFD').replace(/[^a-z]/g, '');
  return CORRETORES_FUNIL_ANTIGO.includes(n);
}
function ehBrunaSdrNome(nome) {
  const n = String(nome || '').trim().toLowerCase().normalize('NFD').replace(/[^a-z]/g, '');
  return n === 'brunasdr' || n === 'bruna';
}
// A Bruna SDR tem uma coluna extra "Aluguel" no fim (leads de aluguel que ela atende e repassa pra Cyda).
function listaEtapasDoCorretor(nome) {
  if (funilAntigoDe(nome)) return ETAPAS_ANTIGAS;
  return ehBrunaSdrNome(nome) ? ETAPAS_NOVAS.concat(['Aluguel']) : ETAPAS_NOVAS;
}
function rotuloEtapa(etapa, nomeCorretor) { return funilAntigoDe(nomeCorretor) ? etapa : (ROTULOS_ETAPA_NOVA[etapa] || etapa); }
function etapaNoFunil(etapa, nomeCorretor) {
  const lista = listaEtapasDoCorretor(nomeCorretor);
  if (lista.includes(etapa)) return etapa;
  if (funilAntigoDe(nomeCorretor)) return MAPA_PARA_LOCACAO[etapa] || 'Novo Lead';
  if (MAPA_ETAPA_ANTIGA_NOVA[etapa]) return MAPA_ETAPA_ANTIGA_NOVA[etapa];
  return 'Novo';
}
const PERDIDO_ABERTO = new Set();
let RESUMO_PERDIDOS_ABERTO = false;
function estagioCorretorDoLead(l) { return etapaNoFunil(l.status_corretor, l.corretor); }
function rotuloEstagioDoLead(l) { return rotuloEtapa(estagioCorretorDoLead(l), l.corretor); }
// O lead antigo da coluna "Sem retorno" (que não existe mais) conta como perdido.
function ehPerdido(l) {
  return ABA_CRM === 'sdr' ? (l.perdido === true || l.status === 'Sem retorno') : (l.perdido_corretor === true || l.status_corretor === 'Sem retorno');
}
function ehPerdidoLegado(l) { return ABA_CRM === 'sdr' ? l.status === 'Sem retorno' : l.status_corretor === 'Sem retorno'; }
function funilDoPerdido(l) {
  if (ABA_CRM === 'sdr') return l.perdido_funil || (l.status === 'Sem retorno' ? 'Sem retorno (antes da mudança)' : statusDoLead(l));
  return l.perdido_corretor_funil ? etapaNoFunil(l.perdido_corretor_funil, l.corretor) : (l.status_corretor === 'Sem retorno' ? 'Sem retorno (antes da mudança)' : estagioCorretorDoLead(l));
}
// Nome da etapa como aparece na tela (ex.: Novo → "Novo / Triagem").
function rotuloFunilDoPerdido(l) { const f = funilDoPerdido(l); return ABA_CRM === 'sdr' ? f : rotuloEtapa(f, l.corretor); }
async function postarPerdido(id, perdido, funil) {
  const res = await fetch('/api/leads/' + id + '/perdido', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ perdido: perdido, funil: funil, board: ABA_CRM === 'sdr' ? 'sdr' : 'corretor' }),
  });
  let data = {};
  try { data = await res.json(); } catch (e) {}
  if (!res.ok || data.ok === false) throw new Error(data.erro || 'Não consegui salvar.');
  return data;
}
function limparPerdidoLocal(l, board) {
  if (board === 'sdr') { l.perdido = false; l.perdido_funil = null; l.perdido_em = null; }
  else { l.perdido_corretor = false; l.perdido_corretor_funil = null; l.perdido_corretor_em = null; }
}
// colunaTela = a coluna onde o card está/foi solto (na visão por corretor é a coluna do corretor).
async function marcarPerdidoIds(ids, colunaTela) {
  const falhas = [];
  for (const id of ids) {
    try {
      const lead = leadsAtivos().find(x => String(x.id) === String(id));
      const funil = ABA_CRM === 'sdr' ? colunaTela : (lead ? estagioCorretorDoLead(lead) : 'Novo');
      await postarPerdido(id, true, funil);
    } catch (e) { falhas.push(e.message); }
  }
  PERDIDO_ABERTO.add(colunaTela);
  await carregar();
  if (falhas.length) alert('Não consegui marcar ' + falhas.length + ' card(s) como perdido: ' + falhas[0]);
}
async function reativarLead(id) {
  await postarPerdido(id, false);
  await carregar();
}
function alternarPerdido(coluna) {
  if (PERDIDO_ABERTO.has(coluna)) PERDIDO_ABERTO.delete(coluna); else PERDIDO_ABERTO.add(coluna);
  render();
}
function alternarResumoPerdidos() { RESUMO_PERDIDOS_ABERTO = !RESUMO_PERDIDOS_ABERTO; render(); }


const COLUNAS_FUNIL = ['Novo', 'Reaquecendo', 'Aguardando retorno', 'Repassado ao corretor', 'Visita agendada', 'Compra futura', 'Já comprou', 'Venda efetuada'];

// Paleta viva, uma cor por coluna — usada no cabeçalho e na barrinha
// lateral de cada cartão daquela coluna. (Quadro em formato de funil — usado na aba "CRM da SDR")
const CORES_COLUNA_FUNIL = {
  'Novo':                   { header: '#3b6cf0', accent: '#3b6cf0', texto: '#ffffff' },
  'Reaquecendo':            { header: '#f2941c', accent: '#f2941c', texto: '#ffffff' },
  'Aguardando retorno':     { header: '#9b4de0', accent: '#9b4de0', texto: '#ffffff' },
  'Repassado ao corretor':  { header: '#e8479e', accent: '#e8479e', texto: '#ffffff' },
  'Visita agendada':        { header: '#0aa5c2', accent: '#0aa5c2', texto: '#ffffff' },
  'Compra futura':          { header: '#5b6bf5', accent: '#5b6bf5', texto: '#ffffff' },
  'Já comprou':             { header: '#c9a20a', accent: '#c9a20a', texto: '#ffffff' },
  'Venda efetuada':         { header: '#17a34a', accent: '#17a34a', texto: '#ffffff' },
  'Sem retorno':            { header: '#6b7280', accent: '#6b7280', texto: '#ffffff' },
};

// Nome fixo da coluna de triagem — leads sem corretor definido caem aqui.
const COLUNA_TRIAGEM = 'Novo Lead';

// Opções de canal/origem — mesmas do /dashboard, pra bater com o que já existe.
const ORIGENS = ['OLX/Canal Pro', 'Meta Ads', 'Facebook', 'Patrocinado', 'TikTok', 'Instagram', 'Comentário', 'SDR', 'Juliane', 'Outro'];

// Quadro por corretor — usado na aba principal da Juliane. As colunas são
// montadas na hora, com base em quem realmente tem lead no sistema.
// Ordem e conjunto fixos de corretores no quadro da Juliane — não muda
// sozinho conforme os dados; só muda quando alguém pedir pra ajustar aqui.
const ORDEM_CORRETORES_JULIANE = ['Bruna SDR', 'Junior', 'Laís', 'Patricia', 'Michelle', 'Renata', 'Bruno', 'Juliane', 'Amanda', 'Cyda', 'Lucas', 'Nalcio'];

// Uma cor fixa e diferente pra cada um (não é por hash, pra ficar sempre
// igual e fácil de reconhecer de relance).
const CORES_CORRETORES_JULIANE = {
  'Junior':    '#3b6cf0',
  'Laís':      '#e8479e',
  'Patricia':  '#12b76a',
  'Michelle':  '#9b4de0',
  'Renata':    '#c9a20a',
  'Bruno':     '#e0453f',
  'Juliane':   '#5b6bf5',
  'Amanda':    '#f2789c',
  'Cyda':      '#2dd4bf',
  'Bruna SDR': '#f2941c',
  'Lucas':     '#0ea5e9',
  'Rubens':    '#92400e',
  'Nalcio':    '#7c3aed',
};

function colunasCorretorAtual() {
  return [COLUNA_TRIAGEM, ...ORDEM_CORRETORES_JULIANE];
}

function corColunaCorretor(coluna) {
  if (coluna === COLUNA_TRIAGEM) return { header: '#64748b', accent: '#64748b', texto: '#ffffff' };
  const cor = CORES_CORRETORES_JULIANE[coluna] || corDoCorretor(coluna);
  return { header: cor, accent: cor, texto: '#ffffff' };
}

// Em qual coluna esse lead cai, no quadro por corretor: já tem corretor
// definido → vai direto pra coluna dele. Sem corretor → "Novo Lead", seja
// ele reaquecido pela SDR ou direto do canal — a etiqueta no card (🔥
// REAQUECIDO ou 📡 Canal) já conta essa diferença, sem precisar de duas colunas.
function colunaCorretorDoLead(lead) {
  return (lead.corretor && lead.corretor.trim()) ? lead.corretor.trim() : COLUNA_TRIAGEM;
}

function statusDoLead(lead) {
  return COLUNAS_FUNIL.includes(lead.status) ? lead.status : 'Novo';
}

function temHistoricoDuplicado(lead) {
  return !!(lead.outros_corretores && lead.outros_corretores.trim());
}

function corretoresEnvolvidos(lead) {
  const lista = [];
  if (lead.corretor) lista.push(lead.corretor);
  if (lead.outros_corretores) {
    lead.outros_corretores.split(',').map(s => s.trim()).filter(Boolean).forEach(c => {
      if (!lista.includes(c)) lista.push(c);
    });
  }
  return lista;
}

const PALETA_CORES = ['#3b6cf0', '#e0453f', '#f2941c', '#12b76a', '#9b4de0', '#e8479e', '#0aa5c2', '#c9a20a'];
const NOMES_OFICIAIS_CORRETORES = ['Junior', 'Laís', 'Patricia', 'Michelle', 'Renata', 'Bruno', 'Juliane', 'Amanda', 'Cyda', 'Bruna SDR', 'Lucas', 'Nalcio'];
function normalizarNomeCorretor(nomeDigitado) {
  const chave = (nomeDigitado || '').trim();
  if (!chave) return chave;
  const semAcento = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  const alvo = semAcento(chave);
  const oficial = NOMES_OFICIAIS_CORRETORES.find(n => semAcento(n) === alvo);
  return oficial || chave;
}

// O código do imóvel guarda coisas diferentes conforme a origem: pra
// OLX/Canal Pro é o número do CRM de verdade; pra Patrocinado (Insta/Face)
// é um código tipo "VD01" que é parte do NOME do imóvel, não um CRM — por
// isso junta com o nome em vez de rotular como CRM nesse caso.
function badgeImovel(lead) {
  if (!lead.imovel_desc && !lead.imovel_codigo) return '';
  if (lead.origem === 'OLX/Canal Pro') {
    return \`\${lead.imovel_desc ? \`<span class="badge" style="background:#f3ecff;color:#7c3aed;border:1px solid #ddd0fb;">🏠 \${lead.imovel_desc}</span>\` : ''}\${lead.imovel_codigo ? \`<span class="badge" style="background:#eef6ff;color:#0b6bcb;border:1px solid #bfe0fb;">CRM: \${lead.imovel_codigo}</span>\` : ''}\`;
  }
  const nomeCompleto = [lead.imovel_codigo, lead.imovel_desc].filter(Boolean).join(' - ');
  return \`<span class="badge" style="background:#f3ecff;color:#7c3aed;border:1px solid #ddd0fb;">🏠 \${nomeCompleto}</span>\`;
}

function corDoCorretor(nome) {
  let hash = 0;
  for (let i = 0; i < nome.length; i++) hash = (hash * 31 + nome.charCodeAt(i)) >>> 0;
  return PALETA_CORES[hash % PALETA_CORES.length];
}

function corretoresRepassadosLista(lead) {
  return (lead.corretores_repassados || '').split(',').map(s => s.trim()).filter(Boolean);
}

function renderChipsCorretores(lead) {
  const lista = corretoresRepassadosLista(lead);
  return lista.map(nome => {
    const cor = corDoCorretor(nome);
    return \`<span class="chip-corretor" style="border-color:\${cor};color:\${cor};background:\${cor}1a">\${nome}<button data-nome="\${nome}" class="chip-remove">×</button></span>\`;
  }).join('') + \`<button class="chip-add" id="add-corretor-btn" type="button">+</button>\`;
}

async function carregar() {
  try {
    const [resTodos, resSdr] = await Promise.all([
      fetch('/api/leads/todos-resumo', { cache: 'no-store' }),
      fetch('/api/leads/carteira-sdr', { cache: 'no-store' }),
    ]);
    const dataTodos = await resTodos.json();
    const dataSdr = await resSdr.json();
    LEADS_JULIANE = dataTodos.leads || dataTodos || [];
    LEADS_SDR = dataSdr.leads || dataSdr || [];
    await carregarCorretoresExtra();
    render();
  } catch (err) {
    document.getElementById('board').innerHTML = '<div style="color:var(--muted);padding:20px;">Erro ao carregar leads. Recarregue a página.</div>';
  }
}

function trocarAba(aba) {
  ABA_CRM = aba;
  document.getElementById('titulo-pagina').textContent = aba === 'sdr' ? 'CRM - SDR REAQUECIMENTO' : 'CRM - JULIANE';
  document.getElementById('subtitulo-pagina').textContent = aba === 'sdr'
    ? 'Você está vendo e editando a carteira da SDR.'
    : 'Mostra só quem chegou de 17/09 pra cá. Quem já tem corretor cai direto na coluna dele; sem corretor, só aparece se já foi repassado pela SDR.';
  render();
}


// ─── Filtro por campanha (usa o nome da campanha/imóvel do lead) ───
let FILTRO_CAMPANHA = '';
function nomeCampanhaDoLead(l) { return String((l && l.imovel_desc) || '').trim() || '(sem campanha)'; }
function atualizarOpcoesCampanha(base) {
  const sel = document.getElementById('filtro-campanha');
  if (!sel) return;
  const cont = {};
  (base || []).forEach(l => { const c = nomeCampanhaDoLead(l); cont[c] = (cont[c] || 0) + 1; });
  const nomes = Object.keys(cont).sort((a, b) => cont[b] - cont[a] || a.localeCompare(b));
  const assinatura = nomes.map(n => n + '|' + cont[n]).join(';');
  if (sel.dataset.assinatura !== assinatura) {
    sel.innerHTML = '';
    const todas = document.createElement('option');
    todas.value = ''; todas.textContent = 'Todas as campanhas';
    sel.appendChild(todas);
    nomes.forEach(n => {
      const o = document.createElement('option');
      o.value = n; o.title = n;
      o.textContent = (n.length > 42 ? n.slice(0, 41) + '…' : n) + ' (' + cont[n] + ')';
      sel.appendChild(o);
    });
    sel.dataset.assinatura = assinatura;
  }
  if (FILTRO_CAMPANHA && !cont[FILTRO_CAMPANHA]) FILTRO_CAMPANHA = '';
  sel.value = FILTRO_CAMPANHA;
}

// ─── Filtro por período (chegada do lead ou última movimentação) ───
let FILTRO_PERIODO = '', FILTRO_PERIODO_BASE = 'chegada', PERIODO_DE = '', PERIODO_ATE = '';
function dataMovimentacaoDoLead(l) { return (ABA_CRM === 'sdr' ? l.status_alterado_em : l.status_corretor_alterado_em) || l.distribuido_em; }
function hojeBRT() { return new Date().toLocaleDateString('sv-SE', { timeZone: 'America/Sao_Paulo' }); }
function somarDiasISO(iso, n) { const d = new Date(iso + 'T12:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); }
function intervaloDoPeriodo() {
  const h = hojeBRT();
  if (FILTRO_PERIODO === 'hoje') return [h, h];
  if (FILTRO_PERIODO === 'ontem') { const o = somarDiasISO(h, -1); return [o, o]; }
  if (FILTRO_PERIODO === '7d') return [somarDiasISO(h, -6), h];
  if (FILTRO_PERIODO === '30d') return [somarDiasISO(h, -29), h];
  if (FILTRO_PERIODO === 'mes') return [h.slice(0, 8) + '01', h];
  if (FILTRO_PERIODO === 'mes_passado') { const p = somarDiasISO(h.slice(0, 8) + '01', -1); return [p.slice(0, 8) + '01', p]; }
  if (FILTRO_PERIODO === 'custom') return [PERIODO_DE || '0000-00-00', PERIODO_ATE || '9999-99-99'];
  return null;
}
function filtrarPorPeriodo(lista) {
  const iv = intervaloDoPeriodo();
  if (!iv) return lista;
  return lista.filter(l => {
    const bruto = FILTRO_PERIODO_BASE === 'movimentacao' ? dataMovimentacaoDoLead(l) : l.distribuido_em;
    if (!bruto) return false;
    const d = new Date(bruto);
    if (isNaN(d.getTime())) return false;
    const dia = d.toLocaleDateString('sv-SE', { timeZone: 'America/Sao_Paulo' });
    return dia >= iv[0] && dia <= iv[1];
  });
}
function limparFiltros() {
  FILTRO_CAMPANHA = ''; FILTRO_PERIODO = ''; FILTRO_PERIODO_BASE = 'chegada'; PERIODO_DE = ''; PERIODO_ATE = ''; BUSCA = '';
  if (typeof FILTRO_ORIGEM !== 'undefined') FILTRO_ORIGEM = '';
  const zera = { 'busca': '', 'filtro-campanha': '', 'filtro-periodo': '', 'filtro-periodo-base': 'chegada', 'periodo-de': '', 'periodo-ate': '', 'filtro-origem': '' };
  Object.keys(zera).forEach(id => { const el = document.getElementById(id); if (el) el.value = zera[id]; });
  aplicarPeriodoUI();
}
function aplicarPeriodoUI() {
  document.getElementById('filtro-periodo-base').style.display = FILTRO_PERIODO ? '' : 'none';
  document.getElementById('periodo-custom').style.display = FILTRO_PERIODO === 'custom' ? 'inline-flex' : 'none';
  render();
}
// (também aplica o filtro de período)
function filtrarPorCampanha(lista) { return filtrarPorPeriodo(FILTRO_CAMPANHA ? lista.filter(l => nomeCampanhaDoLead(l) === FILTRO_CAMPANHA) : lista); }
function leadsFiltrados() {
  const todos = leadsAtivos();
  const porOrigem = filtrarPorCampanha(FILTRO_ORIGEM ? todos.filter(l => (l.origem || '') === FILTRO_ORIGEM) : todos);
  if (!BUSCA) return porOrigem;
  const b = BUSCA.toLowerCase();
  return porOrigem.filter(l => (l.nome || '').toLowerCase().includes(b) || (l.whatsapp || '').includes(b) ||
    (l.origem || '').toLowerCase().includes(b) || (l.imovel_desc || '').toLowerCase().includes(b));
}

// Monta o CSV só com o que está realmente visível na tela agora (aba
// atual + busca + filtro de data por coluna), não com tudo do sistema.
function exportarCSV() {
  const funcaoColuna = ABA_CRM === 'sdr' ? statusDoLead : colunaCorretorDoLead;
  const leads = leadsFiltrados().filter(l => leadPassaNoFiltroDeData(l, funcaoColuna(l)));
  const cabecalho = ['Nome', 'WhatsApp', 'Coluna', 'Origem', 'Corretor', 'Status SDR', 'Valor do imóvel', 'Tarefa', 'Prazo da tarefa', 'Notas', 'Buscando', 'Chegou em', 'Perdido?', 'Funil onde foi perdido', 'Perdido em'];
  const linhas = leads.map(l => [
    l.nome || '', l.whatsapp || '', funcaoColuna(l), l.origem || '', l.corretor || '', l.status || '',
    l.valor_imovel_sdr || '', l.tarefa_sdr || '',
    l.tarefa_data ? new Date(l.tarefa_data).toLocaleString('pt-BR') : '',
    (l.notas_sdr || '').replace(/\\n/g, ' '), (l.buscando_sdr || '').replace(/\\n/g, ' '),
    l.distribuido_em ? new Date(l.distribuido_em).toLocaleDateString('pt-BR') : '',
    ehPerdido(l) ? 'Sim' : '', ehPerdido(l) ? rotuloFunilDoPerdido(l) : '',
    (ABA_CRM === 'sdr' ? l.perdido_em : l.perdido_corretor_em) ? new Date(ABA_CRM === 'sdr' ? l.perdido_em : l.perdido_corretor_em).toLocaleDateString('pt-BR') : ''
  ]);
  const escapar = v => \`"\${String(v).replace(/"/g, '""')}"\`;
  const csv = [cabecalho, ...linhas].map(linha => linha.map(escapar).join(';')).join('\\r\\n');
  const blob = new Blob(['\\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = \`crm-juliane-\${ABA_CRM}-\${new Date().toISOString().slice(0, 10)}.csv\`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

function render() {
  atualizarOpcoesCampanha(leadsAtivos());
  const leadsBase = leadsAtivos();
  const leads = leadsFiltrados();
  const reaquecerCount = leadsBase.filter(temHistoricoDuplicado).length;

  const vgvTotal = leadsBase.filter(l => !ehPerdido(l)).reduce((soma, lead) => soma + parseValorImovel(lead.valor_imovel_sdr), 0);
  const PERDIDOS = leadsBase.filter(ehPerdido);
  const contagemFunil = {};
  PERDIDOS.forEach(l => { const f = rotuloFunilDoPerdido(l); contagemFunil[f] = (contagemFunil[f] || 0) + 1; });
  const ordemFunis = Object.keys(contagemFunil);
  const visitasTotal = leadsBase.reduce((soma, lead) => soma + (visitaContabilizada(lead) ? (parseInt(lead.visitas_qtd, 10) || 0) : 0), 0);
  const clientesComVisita = leadsBase.filter(visitaContabilizada).length;

  document.getElementById('stats').innerHTML = \`
    <div class="stat"><span class="num">\${leadsBase.length - PERDIDOS.length}</span>\${ABA_CRM === 'sdr' ? 'na carteira' : 'no sistema'}</div>
    \${PERDIDOS.length > 0 ? \`<div class="stat" style="color:#b42318;cursor:pointer;" title="Clique pra ver em qual funil foram perdidos" onclick="alternarResumoPerdidos()"><span class="num">\${PERDIDOS.length}</span>perdidos \${RESUMO_PERDIDOS_ABERTO ? '▴' : '▾'}</div>\` : ''}
    <div class="stat" style="color:#b5720a"><span class="num">\${reaquecerCount}</span>pra reaquecer</div>
    \${vgvTotal > 0 ? \`<div class="stat" style="color:#17a34a"><span class="num">\${formatarReais(vgvTotal)}</span>VGV total</div>\` : ''}
    \${visitasTotal > 0 ? \`<div class="stat" style="color:#1a56db"><span class="num">\${visitasTotal}</span>visitas feitas (\${clientesComVisita} cliente\${clientesComVisita > 1 ? 's' : ''})</div>\` : ''}
    \${RESUMO_PERDIDOS_ABERTO && PERDIDOS.length > 0 ? \`<div class="resumo-perdidos"><b>Perdidos por funil:</b> \${ordemFunis.map(f => f + ' <b>' + contagemFunil[f] + '</b>').join(' · ')}</div>\` : ''}
    <button class="stat" id="btn-trocar-aba" style="cursor:pointer;border:1px solid var(--accent);color:var(--accent);font-weight:700;font-family:inherit;background:#fff;" onclick="trocarAba('\${ABA_CRM === 'sdr' ? 'juliane' : 'sdr'}')">\${ABA_CRM === 'sdr' ? '← Voltar pro quadro por corretor' : 'Ver CRM da SDR →'}</button>
  \`;

  const colunasAtuais = ABA_CRM === 'sdr' ? COLUNAS_FUNIL : colunasCorretorAtual();
  const funcaoColuna = ABA_CRM === 'sdr' ? statusDoLead : colunaCorretorDoLead;
  const funcaoCor = ABA_CRM === 'sdr' ? (c => CORES_COLUNA_FUNIL[c]) : corColunaCorretor;

  const board = document.getElementById('board');
  board.innerHTML = colunasAtuais.map(coluna => {
    const leadsColunaSemFiltro = leads.filter(l => funcaoColuna(l) === coluna && !ehPerdido(l));
    const leadsColuna = leadsColunaSemFiltro.filter(l => leadPassaNoFiltroDeData(l, coluna));
    const perdidosColuna = leads.filter(l => funcaoColuna(l) === coluna && ehPerdido(l) && leadPassaNoFiltroDeData(l, coluna));
    const perdidoAberto = PERDIDO_ABERTO.has(coluna);
    const cor = funcaoCor(coluna);
    const vgvColuna = leadsColuna.reduce((soma, lead) => soma + parseValorImovel(lead.valor_imovel_sdr), 0);
    const filtroAtivo = FILTROS_DATA_COLUNA[coluna] && (FILTROS_DATA_COLUNA[coluna].de || FILTROS_DATA_COLUNA[coluna].ate);
    const painelAberto = COLUNA_FILTRO_ABERTA === coluna;
    // Coluna de corretor de verdade (não a triagem "Novo Lead", nem no
    // funil da SDR) — clicar no nome abre o CRM daquele corretor direto,
    // sem precisar da senha dele. Atalho só pra Juliane/admin gerenciarem.
    const ehColunaCorretor = ABA_CRM !== 'sdr' && coluna !== COLUNA_TRIAGEM;
    const nomeColuna = ehColunaCorretor
      ? \`<span style="cursor:pointer;text-decoration:underline;text-decoration-style:dotted;" title="Abrir o CRM de \${coluna}" onclick="window.open('/meu-crm?corretor=\${encodeURIComponent(coluna)}', '_blank')">\${coluna}</span>\`
      : \`<span>\${coluna}</span>\`;
    return \`
      <div class="column" data-coluna="\${coluna}">
        <div class="column-header" style="background:\${cor.header};color:\${cor.texto}">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
            \${nomeColuna}
            <div style="display:flex;align-items:center;gap:4px;">
              \${ehColunaCorretor ? \`<button class="lupa-filtro-btn" title="Mover cards parados desse corretor" onclick="abrirMoverParados('\${coluna}')">⇄</button>\` : ''}
              <button class="lupa-filtro-btn \${filtroAtivo ? 'ativa' : ''}" title="Filtrar por período" onclick="alternarFiltroData('\${coluna}')">🔍</button>
              <span class="column-count">\${leadsColuna.length}\${filtroAtivo ? \`/\${leadsColunaSemFiltro.length}\` : ''}</span>
            </div>
          </div>
          \${vgvColuna > 0 ? \`<div style="font-size:11px;font-weight:700;opacity:0.95;margin-top:2px;">\${formatarReais(vgvColuna)}</div>\` : ''}
        </div>
        \${painelAberto ? \`
          <div class="filtro-data-painel">
            <label>De</label>
            <input type="date" value="\${(FILTROS_DATA_COLUNA[coluna] && FILTROS_DATA_COLUNA[coluna].de) || ''}" onchange="definirFiltroData('\${coluna}', 'de', this.value)">
            <label>Até</label>
            <input type="date" value="\${(FILTROS_DATA_COLUNA[coluna] && FILTROS_DATA_COLUNA[coluna].ate) || ''}" onchange="definirFiltroData('\${coluna}', 'ate', this.value)">
            \${filtroAtivo ? \`<button class="limpar-filtro-btn" onclick="limparFiltroData('\${coluna}')">Limpar</button>\` : ''}
          </div>
        \` : ''}
        <div class="column-cards tem-perdido" data-coluna="\${coluna}">
          \${leadsColuna.map(lead => cardHtml(lead, cor.accent, coluna === COLUNA_TRIAGEM && ABA_CRM !== 'sdr', coluna !== COLUNA_TRIAGEM && ABA_CRM !== 'sdr')).join('') || (leadsColunaSemFiltro.length > 0 ? '<div style="text-align:center;color:var(--muted);font-size:12px;padding:12px;">Nenhum nesse período</div>' : '')}
        </div>
        <div class="perdido-bloco" data-coluna="\${coluna}">
          <div class="perdido-topo" onclick="alternarPerdido('\${coluna}')" title="Arraste um card pra cá pra marcar como perdido">
            <span>\${perdidoAberto ? '▾' : '▸'} Perdidos</span><span class="perdido-n">\${perdidosColuna.length}</span>
          </div>
          \${perdidoAberto ? \`<div class="perdido-cards">\${perdidosColuna.map(lead => (ehPerdidoLegado(lead) ? '<div class="tag-perdido-antigo">Sem retorno (antes da mudança)</div>' : (ABA_CRM !== 'sdr' ? '<div class="tag-funil-perdido">Perdido em: ' + rotuloFunilDoPerdido(lead) + '</div>' : '')) + cardHtml(lead, '#9aa0ae', coluna === COLUNA_TRIAGEM && ABA_CRM !== 'sdr', coluna !== COLUNA_TRIAGEM && ABA_CRM !== 'sdr')).join('') || '<div style="text-align:center;color:var(--muted);font-size:12px;padding:8px;">Nenhum perdido aqui</div>'}</div>\` : ''}
        </div>
      </div>
    \`;
  }).join('');

  board.querySelectorAll('.lead').forEach(el => {
    el.addEventListener('dragstart', e => {
      LEAD_ARRASTADO = el.dataset.id;
      el.classList.add('dragging');
      e.dataTransfer.effectAllowed = 'move';
    });
    el.addEventListener('dragend', () => el.classList.remove('dragging'));
    el.addEventListener('click', () => abrirModalLead(el.dataset.id));
  });

  board.querySelectorAll('.column-cards').forEach(col => {
    col.addEventListener('dragover', e => {
      e.preventDefault();
      col.closest('.column').classList.add('dragover');
    });
    col.addEventListener('dragleave', () => col.closest('.column').classList.remove('dragover'));
    col.addEventListener('drop', e => {
      e.preventDefault();
      col.closest('.column').classList.remove('dragover');
      if (LEAD_ARRASTADO) {
        const colunaDestino = col.dataset.coluna;
        if (ABA_CRM === 'sdr') {
          salvarCampo(LEAD_ARRASTADO, 'status', colunaDestino, () => { render(); });
        } else {
          // Quadro por corretor: arrastar pra uma coluna de corretor ATRIBUI
          // aquele corretor de verdade (afeta o /dashboard). Como é fácil
          // soltar sem querer, pede confirmação antes de valer de verdade.
          const novoCorretor = colunaDestino === COLUNA_TRIAGEM ? '' : colunaDestino;
          const lead = leadsAtivos().find(l => String(l.id) === String(LEAD_ARRASTADO));
          if (lead && ehPerdido(lead) && colunaCorretorDoLead(lead) === colunaDestino) {
            const idReativar = LEAD_ARRASTADO;
            LEAD_ARRASTADO = null;
            reativarLead(idReativar).catch(e => alert(e.message));
            return;
          }
          const nomeLead = lead ? (lead.nome || 'esse contato') : 'esse contato';
          const mensagem = novoCorretor
            ? \`Tem certeza que quer transferir "\${nomeLead}" para \${novoCorretor}?\`
            : \`Tem certeza que quer tirar "\${nomeLead}" de \${lead ? lead.corretor : 'o corretor atual'} e voltar pra "Novo Lead"?\`;
          if (confirm(mensagem)) {
            if (novoCorretor) transferirPelaJuliane(LEAD_ARRASTADO, novoCorretor, 'Novo', () => { render(); });
            else salvarCampo(LEAD_ARRASTADO, 'corretor', novoCorretor, () => { render(); });
          } else {
            render();
          }
        }
        LEAD_ARRASTADO = null;
      }
    });
  });

  board.querySelectorAll('.perdido-bloco').forEach(bl => {
    bl.addEventListener('dragover', e => { e.preventDefault(); e.stopPropagation(); bl.classList.add('dragover-p'); });
    bl.addEventListener('dragleave', () => bl.classList.remove('dragover-p'));
    bl.addEventListener('drop', e => {
      e.preventDefault();
      e.stopPropagation();
      bl.classList.remove('dragover-p');
      if (!LEAD_ARRASTADO) return;
      const coluna = bl.dataset.coluna;
      const idPerdido = LEAD_ARRASTADO;
      LEAD_ARRASTADO = null;
      if (ABA_CRM !== 'sdr') {
        const ld = leadsAtivos().find(l => String(l.id) === String(idPerdido));
        if (ld && colunaCorretorDoLead(ld) !== coluna) {
          alert('Solte o card no "Perdidos" da coluna do corretor atual dele (' + colunaCorretorDoLead(ld) + ').');
          return;
        }
      }
      marcarPerdidoIds([idPerdido], coluna);
    });
  });

  if (ULTIMO_ADICIONADO_ID) {
    const cardNovo = board.querySelector(\`.lead[data-id="\${ULTIMO_ADICIONADO_ID}"]\`);
    if (cardNovo) {
      cardNovo.classList.add('recem-adicionado');
      cardNovo.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    }
    ULTIMO_ADICIONADO_ID = null;
  }
}

function formatarData(dataStr) {
  if (!dataStr) return null;
  const d = new Date(dataStr);
  if (isNaN(d)) return null;
  return d.toLocaleDateString('pt-BR');
}

// Entende valores digitados livremente: "R$ 350.000", "350 mil", "1,2 milhão"...
function parseValorImovel(texto) {
  if (!texto) return 0;
  let s = String(texto).toLowerCase().replace(/r\\$/g, '').trim();
  let multiplicador = 1;
  if (/milh(a|ã)o|milh(o|õ)es|\\bmi\\b/.test(s)) {
    multiplicador = 1000000;
    s = s.replace(/milh(a|ã)o|milh(o|õ)es|\\bmi\\b/g, '');
  } else if (/\\bmil\\b/.test(s)) {
    multiplicador = 1000;
    s = s.replace(/\\bmil\\b/g, '');
  }
  s = s.replace(/[^\\d.,]/g, '').trim();
  if (!s) return 0;
  if (s.includes('.') && s.includes(',')) {
    s = s.replace(/\\./g, '').replace(',', '.');
  } else if (s.includes(',')) {
    const partes = s.split(',');
    s = (partes[1] && partes[1].length <= 2) ? s.replace(',', '.') : s.replace(/,/g, '');
  } else if (s.includes('.')) {
    const partes = s.split('.');
    if (partes.length > 1 && partes[partes.length - 1].length === 3) s = s.replace(/\\./g, '');
  }
  const num = parseFloat(s);
  return isNaN(num) ? 0 : num * multiplicador;
}

function formatarReais(valor) {
  return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function cardHtml(lead, corBorda, mostrarOrigemTriagem, mostrarStatusSdr) {
  const duplicado = temHistoricoDuplicado(lead);
  const envolvidos = corretoresEnvolvidos(lead);
  const chipsRepassados = corretoresRepassadosLista(lead);
  const dataEtapa = formatarData(lead.status_alterado_em || lead.distribuido_em);
  const tarefaAtrasada = !!(lead.tarefa_data && new Date(lead.tarefa_data) <= new Date());
  const classeDestaque = \`\${tarefaAtrasada ? 'atrasado' : ''} \${lead.cliente_ouro ? 'cliente-ouro' : ''}\`.trim();

  // O selo de reaquecido aparece em QUALQUER coluna (não só na triagem) —
  // mas discreto, sem chamar muita atenção — se a SDR reaqueceu esse
  // contato, é só uma informação a mais. Já o selo "Canal" (chegou puro,
  // sem corretor) só faz sentido mostrar na triagem.
  const seloVisitas = (parseInt(lead.visitas_qtd, 10) || 0) > 0
    ? \`<div class="selo-visitas" \${visitaContabilizada(lead) ? '' : 'style="color:#6b7280;background:#f1f3f7;border-color:#d8dce6;" title="Ainda não entra na contagem: precisa ficar mais de 10h na coluna Visita"'}>🏠 \${parseInt(lead.visitas_qtd, 10)} visita\${parseInt(lead.visitas_qtd, 10) > 1 ? 's' : ''}\${visitaContabilizada(lead) ? '' : ' · a confirmar'}</div>\`
    : '';
  const seloReaquecido = lead.reaquecido_em
    ? \`<div style="color:#c96a12;font-weight:600;font-size:10.5px;margin-top:5px;">🔥 reaquecido</div>\`
    : '';
  const seloCanal = (mostrarOrigemTriagem && !lead.reaquecido_em && lead.origem !== 'Juliane')
    ? \`<span class="badge" style="background:#eef0f6;color:var(--muted);border:1px solid var(--card-border);margin-top:6px;">📡 Canal</span>\`
    : '';
  // Histórico de corretores (quem já teve esse lead) fica escondido atrás
  // de um botãozinho discreto — só abre se ela quiser conferir.
  const botaoHistorico = duplicado
    ? \`<button class="btn-historico" onclick="event.stopPropagation();mostrarHistoricoCorretor('\${lead.id}')" title="Ver histórico de corretores">H</button>\`
    : '';
  const botaoOuro = \`<button class="btn-ouro modal-versao \${lead.cliente_ouro ? 'ativo' : ''}" onclick="event.stopPropagation();alternarClienteOuro('\${lead.id}', \${!lead.cliente_ouro})" title="\${lead.cliente_ouro ? 'Cliente Ouro — clique pra desmarcar' : 'Marcar como Cliente Ouro'}">⭐</button>\`;

  return \`
    <div class="lead \${classeDestaque}" draggable="true" data-id="\${lead.id}" style="\${classeDestaque.includes('atrasado') ? '' : \`border-left-color:\${corBorda}\`}">
      \${botaoHistorico}
      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:6px;padding-right:26px;">
        <div class="lead-nome">\${lead.nome || 'Sem nome'}\${botaoOuro}</div>
        \${lead.valor_imovel_sdr ? \`<span style="font-size:10px;font-weight:700;color:#17a34a;white-space:nowrap;">💰 \${lead.valor_imovel_sdr}</span>\` : ''}
      </div>
      <div class="lead-meta">\${lead.whatsapp || 'sem WhatsApp'}</div>
      \${seloVisitas}\${seloReaquecido}\${seloCanal}
      \${dataEtapa ? \`<div class="lead-meta">Nessa etapa desde \${dataEtapa}</div>\` : ''}
      \${lead.origem ? \`<span class="badge origem\${lead.origem === 'Meta Ads' ? '-meta' : ''}">\${lead.origem === 'Meta Ads' ? '📣 ' : ''}\${lead.origem}</span>\` : ''}
      \${lead.tipo_sdr === 'novo' ? \`<span class="badge" style="background:#e3f8ee;color:#0f7a4a;border:1px solid #17a34a;" title="Lead novo de campanha, atendido do zero pela Bruna (SDR)">🆕 SDR · Atendido do zero</span>\` : (lead.tipo_sdr === 'reaquecido' || lead.veio_sdr) ? \`<span class="badge" style="background:#fff1e0;color:#c2700a;border:1px solid #f2941c;" title="Lead antigo reaquecido pela SDR">🔁 SDR · Reaquecido</span>\` : ''}
      \${lead.origem === 'Meta Ads' && lead.distribuido_em ? \`<div class="lead-meta" style="color:#2a5bd7;">📥 chegou \${new Date(lead.distribuido_em).toLocaleString('pt-BR', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' })}</div>\` : ''}
      \${badgeImovel(lead)}
      \${lead.corretor ? \`<div><span class="chip-corretor" style="border-color:\${corDoCorretor(lead.corretor)};color:\${corDoCorretor(lead.corretor)};background:\${corDoCorretor(lead.corretor)}1a">\${lead.corretor}</span></div>\` : ''}
      \${lead.tarefa_sdr ? \`<div class="tarefa-preview" style="\${tarefaAtrasada ? 'color:#e0453f;' : ''}">\${tarefaAtrasada ? '⏰ ATRASADO — ' : '📌 '}\${lead.tarefa_sdr}\${lead.tarefa_data ? \` (\${new Date(lead.tarefa_data).toLocaleString('pt-BR', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' })})\` : ''}</div>\` : ''}
      \${lead.ultima_atualizacao_sdr ? \`<div class="tarefa-preview" style="color:var(--muted);font-weight:600;">🗓️ Atualizado até \${formatarData(lead.ultima_atualizacao_sdr)}</div>\` : ''}
      \${lead.buscando_sdr ? \`<div class="lead-notas" style="color:#5b6bf5;font-weight:600;">🔎 \${lead.buscando_sdr.split('\\n')[0]}</div>\` : ''}
    </div>
  \`;
}

function abrirModalLead(id) {
  const lead = leadsAtivos().find(l => String(l.id) === String(id));
  if (!lead) return;
  const duplicado = temHistoricoDuplicado(lead);
  const envolvidos = corretoresEnvolvidos(lead);
  const data = lead.distribuido_em ? new Date(lead.distribuido_em).toLocaleDateString('pt-BR') : '—';
  const waLink = lead.whatsapp ? \`https://wa.me/\${lead.whatsapp}\` : null;

  document.getElementById('modal').innerHTML = \`
    \${ehPerdido(lead) ? '<div class="faixa-perdido"><b>❌ LEAD PERDIDO</b><span>Funil: ' + rotuloFunilDoPerdido(lead) + '</span></div>' : ''}
    <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;">
      <h2>\${lead.nome || 'Sem nome'}\${duplicado ? \`<button class="btn-historico modal-versao" onclick="mostrarHistoricoCorretor('\${lead.id}')" title="Ver histórico de corretores">H</button>\` : ''}<button class="btn-ouro modal-versao \${lead.cliente_ouro ? 'ativo' : ''}" onclick="alternarClienteOuro('\${lead.id}', \${!lead.cliente_ouro})" title="\${lead.cliente_ouro ? 'Cliente Ouro — clique pra desmarcar' : 'Marcar como Cliente Ouro'}">⭐</button></h2>
      <span id="badge-valor-imovel">\${lead.valor_imovel_sdr ? \`<span class="badge" style="background:#eafcea;color:#17a34a;border:1px solid #a8ecca;white-space:nowrap;">💰 \${lead.valor_imovel_sdr}</span>\` : ''}</span>
    </div>
    <div class="lead-meta">\${lead.whatsapp || 'sem WhatsApp'} · chegou em \${data}<button type="button" class="btn-editar-contato" onclick="abrirEdicaoContato()">✎ Corrigir contato</button></div>
    <div class="painel-contato" id="painel-contato">
      <label>Nome</label>
      <input type="text" id="ed-nome" value="\${(lead.nome || '').replace(/"/g, '&quot;')}">
      <label>WhatsApp (com DDD)</label>
      <input type="text" id="ed-whats" inputmode="tel" placeholder="(62) 99999-9999" value="\${lead.whatsapp || ''}">
      <div class="aviso-contato" id="ed-aviso"></div>
      <div class="acoes-contato">
        <button type="button" class="primary-btn" onclick="salvarContato('\${lead.id}')">Salvar contato</button>
        <button type="button" class="close-btn" onclick="abrirEdicaoContato()">Cancelar</button>
      </div>
    </div>
    <select id="modal-origem" class="badge-select"><option value="" \${!lead.origem ? 'selected' : ''}>— sem canal —</option>\${(ORIGENS.includes(lead.origem) || !lead.origem ? ORIGENS : [lead.origem, ...ORIGENS]).map(o => \`<option value="\${o}" \${lead.origem === o ? 'selected' : ''}>\${o}</option>\`).join('')}</select>
    \${badgeImovel(lead)}

    \${ABA_CRM === 'sdr' ? \`
      <label>Status</label>
      <select id="modal-status">
        \${COLUNAS_FUNIL.map(c => \`<option value="\${c}" \${statusDoLead(lead) === c ? 'selected' : ''}>\${c}</option>\`).join('')}
      </select>
      \${lead.status_alterado_em ? \`<div class="lead-meta" style="margin-top:4px;">Nessa etapa desde \${formatarData(lead.status_alterado_em)}</div>\` : ''}
      <label>Corretor</label>
      <select id="modal-corretor">
        <option value="" \${!lead.corretor ? 'selected' : ''}>— Repassado ao corretor (sem corretor ainda) —</option>
        \${NOMES_OFICIAIS_CORRETORES.map(c => \`<option value="\${c}" \${lead.corretor === c ? 'selected' : ''}>\${c}</option>\`).join('')}
      </select>
      \${lead.corretor ? \`<div style="margin-top:6px;"><span class="chip-corretor" style="border-color:\${corDoCorretor(lead.corretor)};color:\${corDoCorretor(lead.corretor)};background:\${corDoCorretor(lead.corretor)}1a">\${lead.corretor}</span></div>\` : ''}
    \` : \`
      <label>Corretor</label>
      <select id="modal-corretor">
        <option value="" \${!lead.corretor ? 'selected' : ''}>— Novo Lead (sem corretor ainda) —</option>
        \${colunasCorretorAtual().filter(c => c !== COLUNA_TRIAGEM).map(c => \`<option value="\${c}" \${lead.corretor === c ? 'selected' : ''}>\${c}</option>\`).join('')}
        <option value="__reaq__">♻️ Mandar pro Reaquecimento da Bruna</option>
      </select>
      <label>Ao transferir, enviar para a coluna</label>
      <select id="modal-coluna-destino">
        \${COLUNAS_DESTINO_CORRETOR.map(c => \`<option value="\${c}">\${rotuloEtapa(c, '')}</option>\`).join('')}
      </select>
      \${lead.corretor ? \`<div style="margin-top:6px;"><span class="chip-corretor" style="border-color:\${corDoCorretor(lead.corretor)};color:\${corDoCorretor(lead.corretor)};background:\${corDoCorretor(lead.corretor)}1a">\${lead.corretor}</span></div>\` : ''}
    \`}

    <label>Tarefa</label>
    <input type="text" id="modal-tarefa" placeholder="Próximo passo, ex: ligar amanhã 14h" value="\${lead.tarefa_sdr || ''}">

    <label>Prazo da tarefa</label>
    <input type="datetime-local" id="modal-tarefa-data" value="\${lead.tarefa_data ? new Date(new Date(lead.tarefa_data).getTime() - new Date(lead.tarefa_data).getTimezoneOffset() * 60000).toISOString().slice(0, 16) : ''}">
    \${lead.tarefa_sdr || lead.tarefa_data ? '<button type="button" class="close-btn" id="modal-tarefa-concluida" style="width:100%;margin-top:6px;color:#17a34a;border-color:#a8ecca;">✓ Tarefa concluída</button>' : ''}

    <div style="display:flex;gap:8px;">
      <div style="flex:1;">
        <label>Atualizado até (data)</label>
        <input type="date" id="modal-ultima-atualizacao" value="\${lead.ultima_atualizacao_sdr ? String(lead.ultima_atualizacao_sdr).slice(0, 10) : ''}">
      </div>
      <div style="flex:1;">
        <label>Valor do imóvel buscado</label>
        <input type="text" id="modal-valor-imovel" placeholder="Ex: R$ 350.000" value="\${lead.valor_imovel_sdr || ''}">
      </div>
    </div>

    \${mostrarCampoVisitas(lead) ? \`
    <label>Visitas com este cliente</label>
    <div class="visitas-box">
      <button type="button" class="vis-btn" onclick="ajustarVisitas('\${lead.id}', -1)" aria-label="Diminuir visitas">−</button>
      <span class="vis-num" id="vis-num">\${parseInt(lead.visitas_qtd, 10) || 0}</span>
      <button type="button" class="vis-btn" onclick="ajustarVisitas('\${lead.id}', 1)" aria-label="Aumentar visitas">+</button>
      <span class="vis-txt" id="vis-txt">\${(parseInt(lead.visitas_qtd, 10) || 0) === 1 ? 'imóvel visitado com este cliente' : 'imóveis visitados com este cliente'}</span>
    </div>

    \` : ''}

    <label>Etapa da venda</label>
    <div class="etapas-venda" id="etapas-venda">
      <label class="etapa-item \${lead.aprovado ? 'marcada' : ''}"><input type="checkbox" data-campo="aprovado" \${lead.aprovado ? 'checked' : ''}> Aprovado</label>
      <label class="etapa-item \${lead.visita ? 'marcada' : ''}"><input type="checkbox" data-campo="visita" \${lead.visita ? 'checked' : ''}> Visita</label>
      <label class="etapa-item \${lead.documentacao ? 'marcada' : ''}"><input type="checkbox" data-campo="documentacao" \${lead.documentacao ? 'checked' : ''}> Documentação</label>
      <label class="etapa-item \${lead.proposta ? 'marcada' : ''}"><input type="checkbox" data-campo="proposta" \${lead.proposta ? 'checked' : ''}> Proposta</label>
      <label class="etapa-item \${lead.venda ? 'marcada' : ''}"><input type="checkbox" data-campo="venda" \${lead.venda ? 'checked' : ''}> Venda</label>
    </div>

    <div id="tl-wrap">
      <label>Linha do tempo</label>
      <div class="tl-lista" id="tl-lista">Carregando…</div>
      <div class="tl-novo-box">
        <label for="tl-novo">Última atualização</label>
        <textarea id="tl-novo" placeholder="O que aconteceu agora? Escreva aqui e clique em Salvar: vira um post na linha do tempo."></textarea>
        <div class="tl-aviso">Ao clicar em Salvar, o que você escreveu aqui e qualquer alteração feita ao lado viram posts. Depois de salvos, não podem ser editados nem apagados.</div>
      </div>
    </div>

    <label>O que está buscando</label>
    <textarea id="modal-buscando" placeholder="Ex: apartamento 2 quartos, até R$ 300 mil, região X...">\${lead.buscando_sdr || ''}</textarea>

    <div class="modal-actions">
      <button class="close-btn" id="modal-fechar">Fechar</button>
      <div>
        \${waLink ? \`<a class="wa-btn" href="\${waLink}" target="_blank">WhatsApp ↗</a>\` : ''}
        <span class="saved-flash" id="modal-flash">✅ Salvo!</span>
      </div>
    </div>
    <button class="close-btn" id="modal-perdido" style="width:100%;margin-top:8px;color:#b42318;border-color:#f0c6c1;">\${ehPerdido(lead) ? '↩ Reativar lead (sai de Perdidos)' : '❌ Marcar como perdido'}</button>
    <button class="primary-btn" id="modal-salvar" style="width:100%;margin-top:10px;">💾 Salvar</button>
    \${ABA_CRM === 'sdr' ? '<button class="close-btn" id="modal-remover" style="width:100%;margin-top:8px;color:#b5720a;border-color:var(--warn-border);">Remover da carteira</button>' : ''}
    <button class="close-btn" id="modal-excluir" style="width:100%;margin-top:8px;color:#e0453f;border-color:#e0453f;">🗑️ Excluir permanentemente</button>
  \`;

  document.getElementById('overlay').classList.add('show');
  document.getElementById('modal').classList.toggle('lead-perdido', ehPerdido(lead));
  ligarTimeline(lead);
  document.getElementById('modal-fechar').addEventListener('click', fecharModal);
  document.getElementById('modal-perdido').addEventListener('click', async () => {
    try {
      if (ehPerdido(lead)) {
        await reativarLead(id);
      } else {
        const colunaTela = ABA_CRM === 'sdr' ? statusDoLead(lead) : colunaCorretorDoLead(lead);
        const funilTxt = ABA_CRM === 'sdr' ? statusDoLead(lead) : rotuloEstagioDoLead(lead);
        if (!confirm('Marcar "' + (lead.nome || 'esse contato') + '" como perdido no funil "' + funilTxt + '"?')) return;
        await marcarPerdidoIds([id], colunaTela);
      }
      fecharModal();
    } catch (e) { alert(e.message); }
  });
  const btnRemover = document.getElementById('modal-remover');
  if (btnRemover) {
    btnRemover.addEventListener('click', () => {
      if (!confirm(\`Remover "\${lead.nome || 'esse contato'}" da carteira da SDR? Ele some desse Kanban, mas continua no sistema.\`)) return;
      salvarCampo(id, 'carteira_sdr', false, () => { fecharModal(); carregar(); });
    });
  }
  const btnExcluir = document.getElementById('modal-excluir');
  if (btnExcluir) {
    btnExcluir.addEventListener('click', () => {
      if (!confirm(\`Excluir "\${lead.nome || 'esse contato'}" PERMANENTEMENTE? Isso apaga de vez do sistema — some do seu CRM, do CRM da SDR e do /dashboard. Não tem como desfazer (só recuperando de um backup). Confirma?\`)) return;
      fetch(\`/api/leads/\${id}\`, { method: 'DELETE' })
        .then(res => res.json())
        .then(data => {
          if (!data.ok) { alert('Não consegui excluir: ' + (data.erro || 'erro desconhecido')); return; }
          fecharModal();
          carregar();
        })
        .catch(() => alert('Não consegui excluir. Confere sua internet e tenta de novo.'));
    });
  }
  const selectStatus = document.getElementById('modal-status');
  if (selectStatus) {
    selectStatus.addEventListener('change', e => {
      const novoStatus = e.target.value;
      // Salva primeiro o que estiver digitado (notas, tarefa etc.) antes de
      // trocar o status — senão o texto digitado e não salvo se perdia.
      salvarBlocoTexto(id, lead, () => {
        salvarCampo(id, 'status', novoStatus, () => { render(); abrirModalLead(id); });
      });
    });
  }
  const selectCorretor = document.getElementById('modal-corretor');
  if (selectCorretor) {
    selectCorretor.addEventListener('change', e => {
      const novoCorretor = e.target.value;
      if (novoCorretor === '__reaq__') {
        if (!confirm('Mandar "' + (lead.nome || 'esse card') + '" pro CRM - SDR REAQUECIMENTO da Bruna? Ele sai do corretor.')) { e.target.value = lead.corretor || ''; return; }
        salvarBlocoTexto(id, lead, () => { moverEmMassa([id], '__reaquecimento__', 'Novo', () => { fecharModalMassa(); carregar(); document.getElementById('overlay').classList.remove('show'); }); });
        return;
      }
      salvarBlocoTexto(id, lead, () => {
        if (ABA_CRM !== 'sdr' && novoCorretor) {
          const selCol = document.getElementById('modal-coluna-destino');
          transferirPelaJuliane(id, novoCorretor, selCol ? selCol.value : 'Novo', () => { render(); abrirModalLead(id); });
        } else {
          salvarCampo(id, 'corretor', novoCorretor, () => { render(); abrirModalLead(id); });
        }
      });
    });
  }
  const btnTarefaConcluida = document.getElementById('modal-tarefa-concluida');
  if (btnTarefaConcluida) {
    btnTarefaConcluida.addEventListener('click', () => {
      document.getElementById('modal-tarefa').value = '';
      document.getElementById('modal-tarefa-data').value = '';
      lead.tarefa_sdr = '';
      lead.tarefa_data = null;
      Promise.all([
        fetch(\`/api/leads/\${id}\`, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ campo: 'tarefa_sdr', valor: '' }) }),
        fetch(\`/api/leads/\${id}\`, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ campo: 'tarefa_data', valor: null }) }),
      ]).then(() => {
        render();
        flashModal();
        abrirModalLead(id);
      }).catch(() => {
        alert('Não consegui salvar. Confere sua internet e tenta de novo.');
      });
    });
  }
  const selectOrigem = document.getElementById('modal-origem');
  if (selectOrigem) {
    selectOrigem.addEventListener('change', e => {
      lead.origem = e.target.value;
      salvarCampo(id, 'origem', e.target.value, () => { render(); flashModal(); });
    });
  }
  document.getElementById('modal-salvar').addEventListener('click', () => {
    salvarBlocoTexto(id, lead, () => {
      render();
      mostrarFlashSalvoGrande();
      flashModal();
      carregarTimeline(lead); // o card continua aberto: só atualiza a linha do tempo
    });
  });

  const chipsContainer = document.getElementById('modal-chips-corretores');
  if (chipsContainer) ligarEventosChips(id, lead, chipsContainer);

  document.querySelectorAll('#etapas-venda input[type="checkbox"]').forEach(input => {
    input.addEventListener('change', e => {
      const campo = e.target.dataset.campo;
      const valorNovo = e.target.checked;
      lead[campo] = valorNovo;
      e.target.closest('.etapa-item').classList.toggle('marcada', valorNovo);
      salvarCampo(id, campo, valorNovo, () => { render(); flashModal(); });
    });
  });
}

function ligarEventosChips(id, lead, chipsContainer) {
  chipsContainer.querySelectorAll('.chip-remove').forEach(btn => {
    btn.addEventListener('click', () => {
      const atual = corretoresRepassadosLista(lead).filter(n => n !== btn.dataset.nome);
      const valor = atual.join(', ');
      salvarCampo(id, 'corretores_repassados', valor, () => {
        lead.corretores_repassados = valor;
        render();
        chipsContainer.innerHTML = renderChipsCorretores(lead);
        ligarEventosChips(id, lead, chipsContainer);
      });
    });
  });
  const addBtn = chipsContainer.querySelector('#add-corretor-btn');
  if (addBtn) {
    addBtn.addEventListener('click', () => {
      let nome = prompt('Nome do corretor:');
      if (nome) nome = normalizarNomeCorretor(nome);
      if (!nome || !nome.trim()) return;
      const atual = corretoresRepassadosLista(lead);
      if (!atual.includes(nome.trim())) atual.push(nome.trim());
      const valor = atual.join(', ');
      salvarCampo(id, 'corretores_repassados', valor, () => {
        lead.corretores_repassados = valor;
        render();
        chipsContainer.innerHTML = renderChipsCorretores(lead);
        ligarEventosChips(id, lead, chipsContainer);
      });
    });
  }
}

function abrirModalAdicionar() {
  document.getElementById('modal').innerHTML = \`
    <h2>Adicionar contato</h2>
    <div class="lead-meta">Confere na hora se já foi enviado pra algum corretor</div>

    <label>Nome</label>
    <input type="text" id="add-nome" placeholder="Nome do contato">

    <label>WhatsApp</label>
    <input type="text" id="add-whatsapp" placeholder="Com DDD, ex: 62999998888">

    <label>Origem</label>
    <select id="add-origem">
      \${ORIGENS.map(o => \`<option value="\${o}" \${o === 'Juliane' ? 'selected' : ''}>\${o}</option>\`).join('')}
    </select>

    <label>Destinar direto pra um corretor (opcional)</label>
    <select id="add-corretor">
      <option value="">— Fica comigo por enquanto —</option>
      \${ORDEM_CORRETORES_JULIANE.map(c => \`<option value="\${c}">\${c}</option>\`).join('')}
    </select>

    <div id="add-aviso"></div>

    <div class="modal-actions">
      <button class="close-btn" id="modal-fechar">Cancelar</button>
      <button class="primary-btn" id="add-confirmar">Adicionar</button>
    </div>
  \`;
  document.getElementById('overlay').classList.add('show');
  document.getElementById('modal-fechar').addEventListener('click', fecharModal);
  document.getElementById('add-confirmar').addEventListener('click', confirmarAdicionar);
  document.getElementById('add-whatsapp').addEventListener('keydown', e => {
    if (e.key === 'Enter') confirmarAdicionar();
  });
  setTimeout(() => document.getElementById('add-nome').focus(), 50);
}

async function confirmarAdicionar() {
  const nome = document.getElementById('add-nome').value.trim();
  const whatsapp = document.getElementById('add-whatsapp').value.trim();
  const avisoEl = document.getElementById('add-aviso');

  if (!whatsapp) {
    avisoEl.innerHTML = '<div class="aviso-modal warn">Digita o WhatsApp.</div>';
    return;
  }
  if (!nome) {
    avisoEl.innerHTML = '<div class="aviso-modal warn">Digita o nome também.</div>';
    return;
  }

  avisoEl.innerHTML = '<div class="aviso-modal">Conferindo...</div>';

  const corretorEscolhido = document.getElementById('add-corretor').value;

  try {
    const res = await fetch('/api/leads/conferir', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        nome,
        whatsapp,
        origem: document.getElementById('add-origem').value,
        painel: 'juliane',
        ...(corretorEscolhido ? { corretorAlvo: corretorEscolhido } : {}),
      }),
    });
    const data = await res.json();

    if (!data.ok) {
      avisoEl.innerHTML = \`<div class="aviso-modal warn">⚠️ \${data.erro}</div>\`;
      return;
    }

    if (data.encontrado) {
      const envolvidos = [];
      if (data.lead.corretor) envolvidos.push(data.lead.corretor);
      if (data.lead.outros_corretores) {
        data.lead.outros_corretores.split(',').map(s => s.trim()).filter(Boolean).forEach(c => {
          if (!envolvidos.includes(c)) envolvidos.push(c);
        });
      }
      avisoEl.innerHTML = \`<div class="aviso-modal warn">⚠️ Já existe! Já foi enviado pra: \${envolvidos.length ? envolvidos.join(', ') : 'ninguém ainda'}. Não precisa reenviar.</div>\`;
    } else {
      avisoEl.innerHTML = '<div class="aviso-modal ok">✅ Novo contato, adicionado à carteira.</div>';
    }

    ULTIMO_ADICIONADO_ID = data.lead.id;
    await carregar();
    setTimeout(fecharModal, 900);
  } catch (err) {
    avisoEl.innerHTML = '<div class="aviso-modal warn">⚠️ Erro ao adicionar. Tenta de novo.</div>';
  }
}

// Popup verde grande no topo da tela, confirmando o salvamento.
function mostrarFlashSalvoGrande() {
  let el = document.getElementById('flash-salvo-grande');
  if (!el) {
    el = document.createElement('div');
    el.id = 'flash-salvo-grande';
    el.className = 'flash-salvo-grande';
    el.textContent = '✅ Salvo!';
    document.body.appendChild(el);
  }
  el.classList.add('show');
  setTimeout(() => el.classList.remove('show'), 1100);
}

function flashModal() {
  const flash = document.getElementById('modal-flash');
  if (!flash) return;
  flash.classList.add('show');
  setTimeout(() => flash.classList.remove('show'), 1600);
}

// ── Linha do tempo do card: posts que depois de publicados não podem ser editados ──
function tlEscapar(t) { return String(t == null ? '' : t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
function tlQuando(iso) {
  try { return new Date(iso).toLocaleString('pt-BR', { timeZone: 'America/Sao_Paulo', day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' }); }
  catch (e) { return ''; }
}
function tlRender(box, d) {
  let h = '';
  if (d.legado && String(d.legado).trim()) {
    h += '<div class="tl-post tl-legado"><div class="tl-cab"><b>Anotações anteriores</b></div><div class="tl-txt">' + tlEscapar(d.legado) + '</div></div>';
  }
  (d.posts || []).forEach(function (p) {
    if (p.tipo === 'nota') {
      h += '<div class="tl-post"><div class="tl-cab"><b>' + tlEscapar(p.autor || '') + '</b><span>' + tlQuando(p.criado_em) + '</span></div><div class="tl-txt">' + tlEscapar(p.texto) + '</div></div>';
    } else {
      h += '<div class="tl-sis"><span>' + tlQuando(p.criado_em) + '</span> · ' + tlEscapar(p.autor || '') + ': ' + tlEscapar(p.texto) + '</div>';
    }
  });
  if (!h) h = '<div class="tl-vazio">Nenhuma atualização ainda. Escreva a primeira abaixo.</div>';
  box.innerHTML = h;
  box.scrollTop = box.scrollHeight;
}
async function carregarTimeline(lead) {
  const box = document.getElementById('tl-lista');
  if (!box) return;
  try {
    const res = await fetch('/api/leads/' + lead.id + '/timeline', { cache: 'no-store' });
    const d = await res.json();
    if (!res.ok || d.ok === false) throw new Error(d.erro || 'erro');
    if (document.getElementById('tl-lista') === box) tlRender(box, d);
  } catch (e) {
    box.textContent = 'Não consegui carregar a linha do tempo. Feche e abra o card de novo.';
  }
}
async function publicarTimeline(lead) {
  const ta = document.getElementById('tl-novo');
  if (!ta) return false;
  const texto = ta.value.trim();
  if (!texto) return false;
  const btn = document.getElementById('tl-pub');
  if (btn) btn.disabled = true;
  try {
    const res = await fetch('/api/leads/' + lead.id + '/timeline', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ texto: texto }) });
    const d = await res.json();
    if (!res.ok || d.ok === false) throw new Error(d.erro || 'Não consegui publicar.');
    ta.value = '';
    lead.notas_sdr = '[' + tlQuando(d.post.criado_em) + ' ' + (d.post.autor || '') + '] ' + texto + (lead.notas_sdr ? String.fromCharCode(10) + lead.notas_sdr : '');
    await carregarTimeline(lead);
    return true;
  } catch (e) {
    alert('⚠️ ' + (e.message || 'Não consegui publicar.') + ' O texto continua na caixa — tente de novo.');
    return false;
  } finally {
    if (btn) btn.disabled = false;
  }
}
function montarModalLargo() {
  const m = document.getElementById('modal');
  const tl = document.getElementById('tl-wrap');
  if (!m || !tl || tl.parentNode !== m) return;
  const esq = document.createElement('div');
  esq.className = 'mcol-esq';
  Array.from(m.children).forEach(function (c) { if (c !== tl) esq.appendChild(c); });
  m.insertBefore(esq, tl);
  m.classList.add('modal-largo');
  // Um único botão Salvar, no canto direito, embaixo da linha do tempo.
  const sv = document.getElementById('modal-salvar');
  if (sv) {
    const cx = document.createElement('div');
    cx.className = 'tl-salvar';
    const fc = document.getElementById('modal-fechar');
    if (fc) cx.appendChild(fc);
    cx.appendChild(sv);
    tl.appendChild(cx);
  }
}
function ligarTimeline(lead) {
  montarModalLargo();
  const b = document.getElementById('tl-pub');
  if (b) b.addEventListener('click', () => publicarTimeline(lead));
  const t = document.getElementById('tl-novo');
  if (t) t.addEventListener('keydown', e => { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); const s = document.getElementById('modal-salvar'); if (s) s.click(); } });
  carregarTimeline(lead);
}

// Junta tudo que está digitado nos campos de texto do modal (notas, o que
// buscando, tarefa, prazo, atualização, valor) e salva de uma vez. Usada
// tanto pelo botão "Salvar" quanto antes de trocar Status/Corretor — assim,
// se digitou algo e mudou a coluna sem clicar em Salvar antes, o que foi
// digitado não se perde mais.
function salvarBlocoTexto(id, lead, aoTerminar) {
  if (!document.getElementById('modal-buscando')) { if (aoTerminar) aoTerminar(); return; }
  // O que estiver digitado na linha do tempo e ainda não publicado vai junto (não se perde ao trocar de coluna).
  const tlPendente = document.getElementById('tl-novo');
  const pubP = (tlPendente && tlPendente.value.trim()) ? publicarTimeline(lead) : Promise.resolve(true);
  const buscando = document.getElementById('modal-buscando').value;
  const tarefa = document.getElementById('modal-tarefa').value;
  const tarefaData = document.getElementById('modal-tarefa-data').value;
  const dataAtualizacao = document.getElementById('modal-ultima-atualizacao').value;
  const valorDigitado = document.getElementById('modal-valor-imovel').value;
  const numero = parseValorImovel(valorDigitado);
  const valorFormatado = numero > 0 ? formatarReais(numero) : '';
  const campoValorEl = document.getElementById('modal-valor-imovel');
  if (campoValorEl) campoValorEl.value = valorFormatado;

  lead.buscando_sdr = buscando;
  lead.tarefa_sdr = tarefa;
  lead.tarefa_data = tarefaData ? new Date(tarefaData).toISOString() : null;
  lead.ultima_atualizacao_sdr = dataAtualizacao;
  lead.valor_imovel_sdr = valorFormatado;

  const campos = [
    ['buscando_sdr', buscando],
    ['tarefa_sdr', tarefa],
    ['tarefa_data', lead.tarefa_data],
    ['ultima_atualizacao_sdr', dataAtualizacao],
    ['valor_imovel_sdr', valorFormatado],
  ];

  Promise.all([pubP, salvarCamposComRetry(id, campos)]).then((r) => {
    if (r[0] === false) return; // não conseguiu publicar a atualização: mantém o card aberto com o texto na caixa
    if (aoTerminar) aoTerminar(valorFormatado);
  }).catch(() => {
    alert('⚠️ Não consegui confirmar que salvou (rede instável). NÃO troque de status/coluna agora — tenta de novo até aparecer "Salvo ✓".');
  });
}

// Salva um campo com até 3 tentativas (rede de tablet/celular costuma cair um
// pouquinho) — só considera sucesso se o servidor realmente confirmar ok:true,
// nunca assume que salvou só porque o fetch não deu erro de rede.
async function salvarUmCampoComRetry(id, campo, valor, tentativas = 3) {
  for (let i = 0; i < tentativas; i++) {
    try {
      const res = await fetch(\`/api/leads/\${id}\`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ campo, valor }),
      });
      const data = await res.json().catch(() => null);
      if (res.ok && data && data.ok) return true;
    } catch (err) {
      // rede caiu no meio — tenta de novo
    }
    if (i < tentativas - 1) await new Promise(r => setTimeout(r, 1000));
  }
  return false;
}

// Roda todos os campos em paralelo (cada um com seu próprio retry) e só
// resolve com sucesso se TODOS confirmaram — senão rejeita, e quem chamou
// sabe que não pode seguir em frente (ex: trocar o status).
async function salvarCamposComRetry(id, campos) {
  const resultados = await Promise.all(campos.map(([campo, valor]) => salvarUmCampoComRetry(id, campo, valor)));
  if (resultados.some(ok => !ok)) throw new Error('Falha ao salvar um ou mais campos');
}

const LISTA_LEADS_VISITAS = { find: (fn) => leadsAtivos().find(fn) };
// O campo de visitas aparece quando o card está na coluna Visita ou em qualquer
// etapa depois dela (ou se já tem visita registrada, pra o número não sumir).
const ETAPAS_DEPOIS_DA_VISITA = ['Aguardando documentação', 'Aguardando aprovação', 'Aprovado', 'Em negociação', 'Venda', 'Aprovação / Proposta', 'Fechamento', 'Análise Cadastral', 'Contrato Assinado'];
function mostrarCampoVisitas(lead) {
  if ((parseInt(lead.visitas_qtd, 10) || 0) > 0) return true;
  return lead.status_corretor === 'Visita' || lead.status_corretor === 'Visita Agendada' || ETAPAS_DEPOIS_DA_VISITA.includes(lead.status_corretor);
}
// Só CONTA no total depois de confirmada: o card precisa ter ficado mais de 10h
// na coluna Visita (tempo da Juliane conferir se não foi engano) ou já ter
// avançado pras etapas seguintes. Card movido por engano e desfeito não conta.
function visitaContabilizada(lead) {
  if ((parseInt(lead.visitas_qtd, 10) || 0) <= 0) return false;
  if (ETAPAS_DEPOIS_DA_VISITA.includes(lead.status_corretor)) return true;
  if ((lead.status_corretor !== 'Visita' && lead.status_corretor !== 'Visita Agendada') || !lead.status_corretor_alterado_em) return false;
  const desde = new Date(lead.status_corretor_alterado_em).getTime();
  return !isNaN(desde) && (Date.now() - desde) > 10 * 60 * 60 * 1000;
}

function ajustarVisitas(id, delta) {
  const lead = LISTA_LEADS_VISITAS.find(l => String(l.id) === String(id));
  if (!lead) return;
  const novo = Math.max(0, Math.min(99, (parseInt(lead.visitas_qtd, 10) || 0) + delta));
  if (novo === (parseInt(lead.visitas_qtd, 10) || 0)) return;
  lead.visitas_qtd = novo;
  if (novo > 0) lead.visita = true;
  const chk = document.querySelector('#etapas-venda input[data-campo="visita"]');
  if (chk && novo > 0) { chk.checked = true; const lb = chk.closest('.etapa-item'); if (lb) lb.classList.add('marcada'); }
  const el = document.getElementById('vis-num');
  if (el) el.textContent = novo;
  const txt = document.getElementById('vis-txt');
  if (txt) txt.textContent = novo === 1 ? 'imóvel visitado com este cliente' : 'imóveis visitados com este cliente';
  salvarCampo(id, 'visitas_qtd', novo, () => { render(); });
}

const LEAD_POR_ID = (id) => leadsAtivos().find(l => String(l.id) === String(id));
function abrirEdicaoContato() {
  const p = document.getElementById('painel-contato');
  if (p) p.style.display = p.style.display === 'block' ? 'none' : 'block';
}

async function patchLeadComErro(id, campo, valor) {
  const res = await fetch(\`/api/leads/\${id}\`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ campo, valor }),
  });
  let data = {};
  try { data = await res.json(); } catch (e) {}
  if (!res.ok || data.ok === false) throw new Error(data.erro || 'Não consegui salvar.');
  return data;
}

async function salvarContato(id) {
  const lead = LEAD_POR_ID(id);
  const aviso = document.getElementById('ed-aviso');
  if (!lead || !aviso) return;
  aviso.textContent = '';
  const nome = document.getElementById('ed-nome').value.trim();
  const whats = document.getElementById('ed-whats').value.trim();
  try {
    if (whats && whats !== String(lead.whatsapp || '')) {
      const r = await patchLeadComErro(id, 'whatsapp', whats);
      lead.whatsapp = r.whatsapp || whats;
      lead.numero_invalido = false;
    }
    if (nome && nome !== (lead.nome || '')) {
      await patchLeadComErro(id, 'nome', nome);
      lead.nome = nome;
    }
    render();
    abrirModalLead(id);
  } catch (err) {
    aviso.textContent = err.message || 'Não consegui salvar.';
  }
}

// Transferência feita pela Juliane no quadro DELA: o card chega na coluna escolhida
// (padrão "Novo") no CRM do corretor, sem virar "reaquecido pela SDR".
const COLUNAS_DESTINO_CORRETOR = ['Novo', 'Conexão', 'Qualificação', 'Atendimento', 'Visita', 'Aprovação / Proposta', 'Fechamento', 'Venda'];
async function transferirPelaJuliane(id, novoCorretor, coluna, aoTerminar) {
  try {
    const res = await fetch('/api/leads/' + id, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ campo: 'corretor', valor: novoCorretor, coluna: coluna || 'Novo' }),
    });
    let data = {};
    try { data = await res.json(); } catch (e) {}
    if (!res.ok || data.ok === false) throw new Error(data.erro || 'Não consegui transferir.');
    const lead = leadsAtivos().find(l => String(l.id) === String(id));
    if (lead) { lead.corretor = novoCorretor; lead.status_corretor = coluna || 'Novo'; lead.status_corretor_alterado_em = new Date().toISOString(); }
    if (aoTerminar) aoTerminar();
  } catch (err) {
    alert(err.message || 'Não consegui salvar. Confere sua internet e tenta de novo.');
  }
}


// ─── Mover cards (individual ou em massa) pra outro corretor ou pro Reaquecimento da Bruna ───
function moverEmMassa(ids, para, coluna, aoTerminar) {
  fetch('/api/leads/mover-em-massa', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ids: ids, para: para, coluna: coluna }) })
    .then(function (r) { return r.json(); })
    .then(function (d) {
      if (!d.ok) { alert('Não consegui mover: ' + (d.erro || 'erro')); return; }
      alert(d.movidos + ' card(s) enviado(s) para ' + d.para + '.');
      if (aoTerminar) aoTerminar();
    })
    .catch(function () { alert('Não consegui mover. Confere a internet e tenta de novo.'); });
}
function fecharModalMassa() { var m = document.getElementById('modal-massa'); if (m) m.remove(); }
function diasParado(l) {
  var d = dataMovimentacaoDoLead(l);
  if (!d) return 9999;
  return Math.floor((Date.now() - new Date(d).getTime()) / 86400000);
}
function abrirMoverParados(coluna) {
  fecharModalMassa();
  var base = leadsAtivos().filter(function (l) { return colunaCorretorDoLead(l) === coluna && !ehPerdido(l); });
  var m = document.createElement('div');
  m.id = 'modal-massa';
  m.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,.45);z-index:9999;display:flex;align-items:center;justify-content:center;padding:12px;';
  var opcoes = NOMES_OFICIAIS_CORRETORES.filter(function (c) { return c !== coluna && c !== 'Bruna SDR'; }).map(function (c) { return '<option value="' + c + '">' + c + '</option>'; }).join('');
  m.innerHTML = '<div style="background:#fff;border-radius:12px;max-width:520px;width:100%;max-height:90vh;overflow:auto;padding:16px;font-family:inherit;">'
    + '<h3 style="margin:0 0 8px;">Mover cards parados de ' + coluna + '</h3>'
    + '<label style="font-size:12px;font-weight:700;">Parados há mais de (dias)</label>'
    + '<input id="massa-dias" type="number" min="0" value="30" style="width:100%;padding:8px;margin:4px 0 10px;border:1px solid #ccc;border-radius:8px;">'
    + '<label style="font-size:12px;font-weight:700;">Mandar para</label>'
    + '<select id="massa-destino" style="width:100%;padding:8px;margin:4px 0 10px;border:1px solid #ccc;border-radius:8px;"><option value="__reaquecimento__">♻️ Reaquecimento da Bruna</option>' + opcoes + '</select>'
    + '<div id="massa-coluna-bloco" style="display:none;"><label style="font-size:12px;font-weight:700;">Coluna de destino</label>'
    + '<select id="massa-coluna" style="width:100%;padding:8px;margin:4px 0 10px;border:1px solid #ccc;border-radius:8px;">' + COLUNAS_DESTINO_CORRETOR.map(function (c) { return '<option value="' + c + '">' + rotuloEtapa(c, '') + '</option>'; }).join('') + '</select></div>'
    + '<div id="massa-lista" style="border:1px solid #eee;border-radius:8px;max-height:260px;overflow:auto;padding:6px;margin-bottom:10px;"></div>'
    + '<div style="display:flex;gap:8px;"><button id="massa-cancelar" style="flex:1;padding:10px;border:1px solid #ccc;border-radius:8px;background:#fff;cursor:pointer;">Cancelar</button>'
    + '<button id="massa-confirmar" style="flex:2;padding:10px;border:0;border-radius:8px;background:#f2941c;color:#fff;font-weight:700;cursor:pointer;">Mover</button></div></div>';
  document.body.appendChild(m);
  function atualizarLista() {
    var dias = parseInt(document.getElementById('massa-dias').value, 10) || 0;
    var alvo = base.filter(function (l) { return diasParado(l) >= dias; }).sort(function (a, b) { return diasParado(b) - diasParado(a); });
    document.getElementById('massa-lista').innerHTML = alvo.length
      ? alvo.map(function (l) { return '<label style="display:flex;gap:8px;align-items:center;padding:4px;font-size:13px;"><input type="checkbox" class="massa-chk" value="' + l.id + '" checked><span style="flex:1;">' + (l.nome || 'sem nome') + '</span><span style="color:#888;">' + (diasParado(l) >= 9999 ? 'sem data' : diasParado(l) + ' dias') + '</span></label>'; }).join('')
      : '<div style="padding:10px;color:#888;font-size:13px;">Nenhum card parado há esse tempo.</div>';
    atualizarBotao();
  }
  function atualizarBotao() {
    var n = document.querySelectorAll('.massa-chk:checked').length;
    var b = document.getElementById('massa-confirmar');
    b.textContent = 'Mover ' + n + ' card(s)'; b.disabled = n === 0;
  }
  document.getElementById('massa-dias').addEventListener('input', atualizarLista);
  document.getElementById('massa-lista').addEventListener('change', atualizarBotao);
  document.getElementById('massa-destino').addEventListener('change', function (e) { document.getElementById('massa-coluna-bloco').style.display = e.target.value === '__reaquecimento__' ? 'none' : 'block'; });
  document.getElementById('massa-cancelar').addEventListener('click', fecharModalMassa);
  document.getElementById('massa-confirmar').addEventListener('click', function () {
    var ids = Array.prototype.map.call(document.querySelectorAll('.massa-chk:checked'), function (c) { return parseInt(c.value, 10); });
    var para = document.getElementById('massa-destino').value;
    var nomePara = para === '__reaquecimento__' ? 'o Reaquecimento da Bruna' : para;
    if (!ids.length || !confirm('Mover ' + ids.length + ' card(s) de ' + coluna + ' para ' + nomePara + '?')) return;
    moverEmMassa(ids, para, document.getElementById('massa-coluna').value, function () { fecharModalMassa(); carregar(); });
  });
  atualizarLista();
}

function alternarClienteOuro(id, novoValor) {
  salvarCampo(id, 'cliente_ouro', novoValor, () => {
    render();
    if (document.getElementById('overlay').classList.contains('show')) abrirModalLead(id);
  });
}

function mostrarHistoricoCorretor(id) {
  const lead = leadsAtivos().find(l => String(l.id) === String(id));
  if (!lead) return;
  const envolvidos = corretoresEnvolvidos(lead);
  const atual = lead.corretor || 'ninguém no momento';
  const anteriores = envolvidos.filter(nome => nome !== lead.corretor);
  const texto = anteriores.length > 0
    ? \`Já passou por: \${anteriores.join(', ')}\\n\\nEstá agora com: \${atual}\`
    : \`Está agora com: \${atual}\`;
  alert(texto);
}

function fecharModal() {
  document.getElementById('overlay').classList.remove('show');
}

document.getElementById('overlay').addEventListener('click', e => {
  if (e.target.id === 'overlay') fecharModal();
});

document.getElementById('btn-adicionar').addEventListener('click', abrirModalAdicionar);

// ─── Corretores adicionados pelo painel ─────────────────────
let CORRETORES_EXTRA = [];
async function carregarCorretoresExtra() {
  try {
    const res = await fetch('/api/corretores-extra', { cache: 'no-store' });
    const data = await res.json();
    if (!data.ok) return;
    CORRETORES_EXTRA = data.corretores || [];
    CORRETORES_EXTRA.forEach(c => {
      if (!ORDEM_CORRETORES_JULIANE.includes(c.nome)) ORDEM_CORRETORES_JULIANE.push(c.nome);
      if (!NOMES_OFICIAIS_CORRETORES.includes(c.nome)) NOMES_OFICIAIS_CORRETORES.push(c.nome);
    });
  } catch (e) { /* segue sem os extras */ }
}

function abrirModalNovoCorretor() {
  const lista = CORRETORES_EXTRA.length
    ? '<label>Adicionados pelo painel</label>' + CORRETORES_EXTRA.map(c =>
        '<div style="display:flex;justify-content:space-between;align-items:center;padding:6px 0;border-bottom:1px solid var(--line, #eee);font-size:13px;">' +
        '<span><b>' + c.nome + '</b> · login: ' + c.usuario + (c.rodizio_meta ? ' · rodízio Meta' : '') + '</span>' +
        '<button type="button" class="close-btn" data-remover-corretor="' + c.id + '" style="padding:2px 8px;">Remover</button></div>').join('')
    : '';
  document.getElementById('modal').innerHTML = \`
    <h2>Adicionar corretor</h2>
    <div class="lead-meta">Cria o CRM dele (login e senha) e libera ele pra receber leads</div>

    <label>Nome do corretor</label>
    <input type="text" id="nc-nome" placeholder="Ex: Carlos">

    <label>WhatsApp (recebe os leads)</label>
    <input type="text" id="nc-whatsapp" placeholder="Com DDD, ex: 62999998888">

    <label>Usuário do CRM</label>
    <input type="text" id="nc-usuario" placeholder="Ex: carlos" autocapitalize="none">

    <label>Senha do CRM (mín. 6 caracteres)</label>
    <input type="text" id="nc-senha" placeholder="Crie uma senha">

    <label style="display:flex;align-items:center;gap:8px;">
      <input type="checkbox" id="nc-rodizio" style="width:auto;margin:0;"> Entra no rodízio dos leads do Meta
    </label>

    <div id="nc-aviso"></div>
    \${lista}
    <div class="modal-actions">
      <button class="close-btn" id="modal-fechar">Fechar</button>
      <button class="primary-btn" id="nc-confirmar">Criar corretor</button>
    </div>
  \`;
  document.getElementById('overlay').classList.add('show');
  document.getElementById('modal-fechar').addEventListener('click', fecharModal);
  document.getElementById('nc-confirmar').addEventListener('click', confirmarNovoCorretor);
  document.querySelectorAll('[data-remover-corretor]').forEach(btn => {
    btn.addEventListener('click', () => removerCorretorExtra(btn.getAttribute('data-remover-corretor')));
  });
  setTimeout(() => document.getElementById('nc-nome').focus(), 50);
}

async function confirmarNovoCorretor() {
  const avisoEl = document.getElementById('nc-aviso');
  const corpo = {
    nome: document.getElementById('nc-nome').value.trim(),
    whatsapp: document.getElementById('nc-whatsapp').value.trim(),
    usuario: document.getElementById('nc-usuario').value.trim(),
    senha: document.getElementById('nc-senha').value,
    rodizio_meta: document.getElementById('nc-rodizio').checked,
  };
  if (!corpo.nome || !corpo.whatsapp || !corpo.usuario || !corpo.senha) {
    avisoEl.innerHTML = '<div class="aviso-modal warn">Preencha nome, WhatsApp, usuário e senha.</div>';
    return;
  }
  try {
    const res = await fetch('/api/corretores-extra', {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(corpo),
    });
    const data = await res.json();
    if (!data.ok) {
      avisoEl.innerHTML = '<div class="aviso-modal warn">⚠️ ' + (data.erro || 'Não consegui criar.') + '</div>';
      return;
    }
    await carregarCorretoresExtra();
    render();
    const link = window.location.origin + '/meu-crm';
    document.getElementById('modal').innerHTML = \`
      <h2>✅ Corretor criado</h2>
      <div class="lead-meta">Mande estes dados pro \${data.corretor.nome}. A senha não aparece de novo.</div>
      <div class="aviso-modal ok" style="user-select:all;white-space:pre-line;">Link: \${link}
Usuário: \${data.corretor.usuario}
Senha: \${corpo.senha}</div>
      <div class="lead-meta" style="margin-top:8px;">\${data.corretor.rodizio_meta ? 'Ele já entra no rodízio dos leads do Meta.' : 'Ele não entra no rodízio. Você pode destinar leads a ele manualmente.'} Uma coluna dele já aparece no seu quadro.</div>
      <div class="modal-actions"><button class="primary-btn" id="modal-fechar">Fechar</button></div>
    \`;
    document.getElementById('modal-fechar').addEventListener('click', fecharModal);
  } catch (e) {
    avisoEl.innerHTML = '<div class="aviso-modal warn">⚠️ Erro de conexão. Tenta de novo.</div>';
  }
}

async function removerCorretorExtra(id) {
  if (!confirm('Remover esse corretor? Ele perde o acesso e sai do rodízio. Os leads dele continuam salvos.')) return;
  try {
    const res = await fetch('/api/corretores-extra/' + encodeURIComponent(id), { method: 'DELETE' });
    const data = await res.json();
    if (!data.ok) { alert(data.erro || 'Não consegui remover.'); return; }
    const removido = CORRETORES_EXTRA.find(c => String(c.id) === String(id));
    if (removido) {
      const i = ORDEM_CORRETORES_JULIANE.indexOf(removido.nome);
      if (i >= 0) ORDEM_CORRETORES_JULIANE.splice(i, 1);
    }
    await carregarCorretoresExtra();
    render();
    abrirModalNovoCorretor();
  } catch (e) { alert('Erro de conexão. Tenta de novo.'); }
}

document.getElementById('btn-novo-corretor').addEventListener('click', abrirModalNovoCorretor);

// Recarrega a página de verdade (não só a lista de leads) — assim, depois
// de um deploy novo, clicar aqui já pega a versão mais recente do CRM.
document.getElementById('btn-atualizar').addEventListener('click', () => {
  location.reload();
});
document.getElementById('btn-baixar-csv').addEventListener('click', exportarCSV);
document.getElementById('btn-salvar-backup').addEventListener('click', () => {
  const btn = document.getElementById('btn-salvar-backup');
  const textoOriginal = btn.textContent;
  btn.textContent = 'Salvando...';
  btn.disabled = true;
  fetch('/api/admin/backups/agora')
    .then(res => res.json())
    .then(data => {
      if (data.ok) {
        alert(\`Backup salvo! \${data.totalLeads || ''} lead(s) no Postgres\${data.drive && data.drive.ok ? ' e no Google Drive' : ''}.\`);
      } else {
        alert('Não consegui salvar o backup: ' + (data.erro || 'erro desconhecido'));
      }
    })
    .catch(() => alert('Não consegui salvar o backup. Confere sua internet e tenta de novo.'))
    .finally(() => { btn.textContent = textoOriginal; btn.disabled = false; });
});

async function salvarCampo(id, campo, valor, aoTerminar) {
  try {
    await fetch(\`/api/leads/\${id}\`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ campo, valor }),
    });
    const lead = leadsAtivos().find(l => String(l.id) === String(id));
    if (lead) lead[campo] = valor;
    if (lead && campo === 'status') limparPerdidoLocal(lead, 'sdr');
    if (lead && (campo === 'status_corretor' || campo === 'corretor')) limparPerdidoLocal(lead, 'corretor');
    if (aoTerminar) aoTerminar();
  } catch (err) {
    alert('Não consegui salvar. Confere sua internet e tenta de novo.');
  }
}

document.getElementById('busca').addEventListener('input', e => { BUSCA = e.target.value; render(); });
document.getElementById('filtro-origem').addEventListener('change', e => { FILTRO_ORIGEM = e.target.value; render(); });
document.getElementById('filtro-campanha').addEventListener('change', e => { FILTRO_CAMPANHA = e.target.value; render(); });
document.getElementById('filtro-periodo').addEventListener('change', e => { FILTRO_PERIODO = e.target.value; aplicarPeriodoUI(); });
document.getElementById('filtro-periodo-base').addEventListener('change', e => { FILTRO_PERIODO_BASE = e.target.value; render(); });
document.getElementById('periodo-de').addEventListener('change', e => { PERIODO_DE = e.target.value; render(); });
document.getElementById('periodo-ate').addEventListener('change', e => { PERIODO_ATE = e.target.value; render(); });
document.getElementById('btn-limpar-filtros').addEventListener('click', limparFiltros);


carregar();
setInterval(carregar, 60000); // atualiza sozinho a cada 1 min
</script>
</body>
</html>`;

module.exports = { JULIANE_HTML };
