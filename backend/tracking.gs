/* Neurosurgery Intelligent Learning – anonymous recording backend (Google Apps Script web app).
   Run setupTracking() once, then Deploy > New deployment > Web app (Execute as: Me; Who has access: Anyone).
   Records only what the site sends under a random learner code. It never receives names, emails or IP addresses. */

var NIL_CODE_RE = /^NIL-[A-HJKMNP-Z2-9]{4}-[A-HJKMNP-Z2-9]{4}$/;
var NIL_MODULES = ['hydrocephalus', 'aneurysms'];
var NIL_EVENTS = ['case_start', 'case_restart', 'answer', 'case_complete'];

function setupTracking() {
  var props = PropertiesService.getScriptProperties();
  var id = props.getProperty('NIL_SHEET_ID');
  var ss = id ? SpreadsheetApp.openById(id) : SpreadsheetApp.create('Neurosurgery Intelligent Learning – Anonymous Results');
  props.setProperty('NIL_SHEET_ID', ss.getId());
  function sheet(name, header) {
    var sh = ss.getSheetByName(name) || ss.insertSheet(name);
    if (sh.getLastRow() === 0) { sh.appendRow(header); sh.setFrozenRows(1); sh.getRange(1, 1, 1, header.length).setFontWeight('bold'); }
    return sh;
  }
  sheet('Events', ['Received (UTC)', 'Learner code', 'Role', 'Module', 'Event', 'Case', 'Attempt', 'Stage', 'Option chosen',
    'Matched team', 'Time on stage (s)', 'Right', 'Total', 'Case duration (s)']);
  sheet('Progress', ['Learner code', 'Module', 'Last saved (UTC)', 'State (JSON)']);
  var disc = sheet('Discussion', ['Received (UTC)', 'Learner code (never shown)', 'Module', 'Case', 'Question (stage)', 'Nickname',
    'Comment', 'Approved', 'Moderator reply (shown as Dr G Narenthiran)']);
  disc.getRange('H2:H2000').insertCheckboxes();
  disc.setColumnWidth(7, 420); disc.setColumnWidth(9, 320);
  disc.getRange('G:G').setWrap(true); disc.getRange('I:I').setWrap(true);
  var sum = sheet('Summary', ['Module', 'Case', 'Starts', 'Completions', 'Mean score (%)', 'Median duration (min)']);
  sum.getRange('H1').setValue('Questions: first-attempt answers');
  sum.getRange('H2').setFormula(
    "=IFERROR(QUERY(Events!A:N,\"select D, F, H, I, count(B) where E = 'answer' and G = 1 group by D, F, H, I order by D, F, H, I label count(B) 'Learners'\",1),\"No answers yet\")");
  var def = ss.getSheetByName('Sheet1'); if (def && ss.getSheets().length > 1) ss.deleteSheet(def);
  var readme = sheet('About', ['Neurosurgery Intelligent Learning – anonymous results']);
  readme.getRange('A2:A8').setValues([
    ['Each row is keyed by a random learner code (NIL-XXXX-XXXX) created in the learner\'s browser. No names, emails or IP addresses are received.'],
    ['Events: one row per case start, restart, answer and completion. "Matched team" = chose the option the treating team chose.'],
    ['Progress: the latest saved progress for each code and module, used only so a learner can resume on another device.'],
    ['Summary: per-case figures are refreshed by running refreshSummary in the Apps Script project; the question table updates by itself.'],
    ['Report results in grouped form only. With few learners, timestamps could hint at who did what.'],
    ['Learners can switch recording off on the site; nothing is then sent.'],
    ['Discussion: learners\' comments arrive unapproved. Tick "Approved" to publish one; type in "Moderator reply" to answer it (shown under the comment once approved). Untick to hide it again.']]);
  refreshSummary();
  Logger.log('SHEET: ' + ss.getUrl());
}

function nilSheet_() {
  var id = PropertiesService.getScriptProperties().getProperty('NIL_SHEET_ID');
  if (!id) throw new Error('Run setupTracking first');
  return SpreadsheetApp.openById(id);
}

function out_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

function clip_(v, n) { return String(v === undefined || v === null ? '' : v).slice(0, n); }
function num_(v, lo, hi) { var x = Number(v); return isFinite(x) && x >= lo && x <= hi ? x : ''; }

function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    var raw = e && e.postData && e.postData.contents;
    if (!raw || raw.length > 100000) return out_({ ok: false, error: 'bad request' });
    var d = JSON.parse(raw);
    if (!NIL_CODE_RE.test(d.code) || NIL_MODULES.indexOf(d.module) < 0) return out_({ ok: false, error: 'bad code or module' });
    lock.waitLock(20000);
    var ss = nilSheet_();
    if (d.kind === 'event') {
      if (NIL_EVENTS.indexOf(d.event) < 0) return out_({ ok: false, error: 'bad event' });
      ss.getSheetByName('Events').appendRow([
        new Date(), d.code, clip_(d.role, 40), d.module, d.event, clip_(d.caseId, 60), num_(d.attempt, 1, 999),
        num_(d.stage, 1, 20), clip_(d.option, 1), d.correct === true ? 'yes' : d.correct === false ? 'no' : '',
        d.ms !== undefined && num_(d.ms, 0, 864e5) !== '' ? Math.round(d.ms / 100) / 10 : '',
        num_(d.right, 0, 50), num_(d.total, 0, 50), num_(d.durationS, 0, 2592000)]);
    } else if (d.kind === 'comment') {
      var text = String(d.text || '').trim(), nick = String(d.nickname || '').trim().slice(0, 30);
      if (text.length < 5 || text.length > 1500) return out_({ ok: false, error: 'length' });
      if (/https?:|www\./i.test(text + ' ' + nick)) return out_({ ok: false, error: 'links not allowed' });
      var dsh = ss.getSheetByName('Discussion');
      var since = new Date(Date.now() - 864e5), n = dsh.getLastRow(), recent = 0;
      if (n >= 2) dsh.getRange(Math.max(2, n - 499), 1, Math.min(500, n - 1), 2).getValues().forEach(function (r) {
        if (r[1] === d.code && r[0] > since) recent++;
      });
      if (recent >= 25) return out_({ ok: false, error: 'daily limit' });
      dsh.appendRow([new Date(), d.code, d.module, clip_(d.caseId, 60), num_(d.stage, 1, 20), nick || 'Anonymous learner', text, false, '']);
      dsh.getRange(dsh.getLastRow(), 8).insertCheckboxes();
    } else if (d.kind === 'state') {
      var json = JSON.stringify(d.state || {});
      if (json.length > 45000) return out_({ ok: false, error: 'state too large' });
      var sh = ss.getSheetByName('Progress');
      var row = findRow_(sh, d.code, d.module);
      if (row) sh.getRange(row, 3, 1, 2).setValues([[new Date(), json]]);
      else sh.appendRow([d.code, d.module, new Date(), json]);
    }
    return out_({ ok: true });
  } catch (err) {
    return out_({ ok: false, error: 'server error' });
  } finally {
    try { lock.releaseLock(); } catch (e2) { }
  }
}

function findRow_(sh, code, mod) {
  var n = sh.getLastRow();
  if (n < 2) return 0;
  var v = sh.getRange(2, 1, n - 1, 2).getValues();
  for (var i = 0; i < v.length; i++) if (v[i][0] === code && v[i][1] === mod) return i + 2;
  return 0;
}

function doGet(e) {
  var p = (e && e.parameter) || {};
  if (p.action === 'comments') return out_(approvedComments_(p.module, p['case']));
  if (p.action === 'replies') return out_(repliesFor_(p.code));
  if (p.action !== 'state' || !NIL_CODE_RE.test(p.code || '')) return out_({ ok: false, error: 'Unknown code format.' });
  var sh = nilSheet_().getSheetByName('Progress');
  var states = {};
  var n = sh.getLastRow();
  if (n >= 2) {
    sh.getRange(2, 1, n - 1, 4).getValues().forEach(function (r) {
      if (r[0] === p.code) { try { states[r[1]] = JSON.parse(r[3]); } catch (x) { } }
    });
  }
  return out_({ ok: true, states: states });
}

function approvedComments_(mod, caseId) {
  if (NIL_MODULES.indexOf(mod) < 0 || !caseId) return { ok: false, error: 'bad request' };
  var dsh = nilSheet_().getSheetByName('Discussion');
  var n = dsh ? dsh.getLastRow() : 0, list = [];
  if (n >= 2) dsh.getRange(2, 1, n - 1, 9).getValues().forEach(function (r) {
    if (r[2] === mod && r[3] === caseId && r[7] === true) {
      list.push({ stage: r[4], nickname: r[5], date: Utilities.formatDate(new Date(r[0]), 'UTC', 'd MMM yyyy'), text: r[6], reply: r[8] || '' });
    }
  });
  return { ok: true, comments: list };
}

/* moderator replies to one learner's own approved comments (found by their code; the code is never returned) */
function repliesFor_(code) {
  if (!NIL_CODE_RE.test(code || '')) return { ok: false, error: 'bad code' };
  var dsh = nilSheet_().getSheetByName('Discussion');
  var n = dsh ? dsh.getLastRow() : 0, list = [];
  if (n >= 2) dsh.getRange(2, 1, n - 1, 9).getValues().forEach(function (r) {
    if (r[1] === code && r[7] === true && String(r[8] || '').trim()) {
      list.push({ id: String(new Date(r[0]).getTime()), module: r[2], caseId: r[3], stage: r[4], comment: String(r[6]).slice(0, 90) });
    }
  });
  return { ok: true, replies: list };
}

function refreshSummary() {
  var ss = nilSheet_();
  var ev = ss.getSheetByName('Events').getDataRange().getValues().slice(1);
  var agg = {};
  ev.forEach(function (r) {
    var k = r[3] + '|' + r[5];
    var a = agg[k] || (agg[k] = { mod: r[3], cs: r[5], starts: 0, done: 0, pct: [], dur: [] });
    if (r[4] === 'case_start') a.starts++;
    if (r[4] === 'case_complete') { a.done++; if (r[12]) a.pct.push(100 * r[11] / r[12]); if (r[13] !== '') a.dur.push(r[13] / 60); }
  });
  function mean(x) { return x.length ? Math.round(10 * x.reduce(function (s, v) { return s + v; }, 0) / x.length) / 10 : ''; }
  function median(x) { if (!x.length) return ''; x = x.slice().sort(function (a, b) { return a - b; }); var m = Math.floor(x.length / 2); return Math.round(10 * (x.length % 2 ? x[m] : (x[m - 1] + x[m]) / 2)) / 10; }
  var rows = Object.keys(agg).sort().map(function (k) { var a = agg[k]; return [a.mod, a.cs, a.starts, a.done, mean(a.pct), median(a.dur)]; });
  var sum = ss.getSheetByName('Summary');
  sum.getRange(2, 1, Math.max(sum.getLastRow(), 2), 6).clearContent();
  if (rows.length) sum.getRange(2, 1, rows.length, 6).setValues(rows);
}

/* Adds a "Learner code" question to both evaluation forms (once) and logs the pre-fill field ids for the site settings. */
function addLearnerCodeToForms() {
  var forms = { hydrocephalus: '1BfNuAAZ6W8NBMn2Q2_yT2KopxnUnMKkzJH_cPq41Iwg', aneurysms: '1PnSZL8eGkoglgMqYOmW1DWnMNUwoN6CEjlGElxdF4IA' };
  Object.keys(forms).forEach(function (m) {
    var f = FormApp.openById(forms[m]);
    var item = null;
    f.getItems(FormApp.ItemType.TEXT).forEach(function (it) { if (it.getTitle() === 'Learner code') item = it.asTextItem(); });
    if (!item) {
      item = f.addTextItem().setTitle('Learner code')
        .setHelpText('Filled in automatically if you came from the cases. It is random and does not identify you; it lets your ratings be matched to your anonymous case results. You may delete it.')
        .setRequired(false);
      f.moveItem(item.getIndex(), 1);
    }
    var url = f.createResponse().withItemResponse(item.createResponse('CODE')).toPrefilledUrl();
    var m2 = url.match(/(entry\.\d+)=CODE/);
    Logger.log(m + ' ENTRY: ' + (m2 ? m2[1] : url));
  });
}
