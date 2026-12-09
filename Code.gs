/**
 * IVUS: recebe as respostas dos formulários e grava na primeira aba da planilha.
 * Cole este código em Extensões > Apps Script de uma planilha Google nova.
 */
var ABA = "Respostas";
var CABECALHO = ["Recebido em", "Formulário", "Empresa", "Responsável", "WhatsApp", "E-mail", "Origem do contato", "Etapa", "Serviços contratados", "Respostas"];
var NOMES = { "orcamento": "Orçamento", "briefing-comercial": "Briefing comercial", "briefing-execucao": "Briefing de execução" };
var IGNORAR = ["access_key", "subject", "from_name", "replyto", "botcheck", "Origem do contato", "Veio de", "Etapa", "Serviços contratados"];

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    var corpo = JSON.parse(e.postData.contents);
    var d = corpo.dados || {};
    if (d.botcheck) return saida_("ignorado");

    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sh = ss.getSheetByName(ABA) || ss.getSheets()[0];
    if (sh.getName() !== ABA) sh.setName(ABA);
    if (sh.getLastRow() === 0) {
      sh.appendRow(CABECALHO);
      sh.setFrozenRows(1);
      sh.getRange(1, 1, 1, CABECALHO.length).setFontWeight("bold");
    }

    function pega(prefixos) {
      for (var k in d) {
        var up = k.toUpperCase();
        for (var i = 0; i < prefixos.length; i++) {
          if (up.indexOf(prefixos[i]) === 0) return String(d[k]);
        }
      }
      return "";
    }

    var respostas = [];
    for (var chave in d) {
      if (IGNORAR.indexOf(chave) > -1) continue;
      respostas.push(chave + ": " + d[chave]);
    }

    var whats = pega(["WHATSAPP", "_WHATSAPP"]);
    sh.appendRow([
      new Date(),
      NOMES[corpo.formulario] || corpo.formulario || "",
      pega(["EMPRESA", "_EMPRESA"]),
      pega(["RESPONSAVEL", "_RESPONSAVEL"]),
      whats ? "'" + whats : "",
      pega(["EMAIL", "_EMAIL"]),
      d["Origem do contato"] || "",
      d["Etapa"] || "",
      d["Serviços contratados"] || "",
      respostas.join("\n")
    ]);
    return saida_("ok");
  } catch (err) {
    return saida_("erro: " + err);
  } finally {
    lock.releaseLock();
  }
}

function doGet() { return saida_("IVUS: recebimento ativo"); }

function saida_(txt) {
  return ContentService.createTextOutput(txt).setMimeType(ContentService.MimeType.TEXT);
}
