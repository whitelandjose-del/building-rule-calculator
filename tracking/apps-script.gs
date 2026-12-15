/**
 * Building Rule calculator: user register (Google Apps Script).
 * Paste into Extensions > Apps Script of a new Google Sheet, then
 * Deploy > New deployment > Web app, Execute as: Me, Who has access: Anyone.
 *
 * Sheet "Users": one row per phone/app install, with last-used date and days used.
 * Sheet "Daily use": one row each day someone opens the app.
 */
const COLS = ['Device ID', 'Name', 'Mobile', 'Email', 'Place', 'Profession', 'LENSFED no.',
              'Registered on', 'Last used', 'Days used', 'Rule book', 'Installed on home screen'];

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const d = JSON.parse(e.postData.contents);
    const clean = v => {
      let s = String(v == null ? '' : v).slice(0, 100);
      return /^[=+\-@]/.test(s) ? "'" + s : s;   // stop formulas being injected
    };
    const id = clean(d.id);
    if (!id) return out('no id');
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const now = new Date();

    const users = sheet(ss, 'Users', COLS);
    const ids = users.getLastRow() > 1
      ? users.getRange(2, 1, users.getLastRow() - 1, 1).getValues().map(r => String(r[0])) : [];
    const i = ids.indexOf(id);
    const profile = [clean(d.name), "'" + clean(d.phone), clean(d.email), clean(d.place), clean(d.prof), clean(d.mem)];
    const rb = String(d.rb || '').toUpperCase(), pwa = d.standalone ? 'Yes' : 'No';
    if (i < 0) {
      users.appendRow([id].concat(profile, [now, now, 1, rb, pwa]));
    } else {
      const row = i + 2;
      users.getRange(row, 2, 1, 6).setValues([profile]);
      if (d.type !== 'update') {
        users.getRange(row, 9).setValue(now);
        users.getRange(row, 10).setValue((Number(users.getRange(row, 10).getValue()) || 0) + 1);
      }
      users.getRange(row, 11, 1, 2).setValues([[rb, pwa]]);
    }

    if (d.type !== 'update') {
      sheet(ss, 'Daily use', ['Date', 'Name', 'Mobile', 'Email', 'Place', 'Profession', 'Rule book', 'Device ID'])
        .appendRow([now, profile[0], profile[1], profile[2], profile[3], profile[4], rb, id]);
    }
    return out('ok');
  } catch (err) {
    return out('error');
  } finally {
    lock.releaseLock();
  }
}

function doGet() { return out('Building Rule register is running.'); }

function sheet(ss, name, head) {
  const sh = ss.getSheetByName(name) || ss.insertSheet(name);
  if (sh.getLastRow() === 0) { sh.appendRow(head); sh.setFrozenRows(1); sh.getRange(1, 1, 1, head.length).setFontWeight('bold'); }
  return sh;
}

function out(t) { return ContentService.createTextOutput(t); }
