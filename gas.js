const REQUIRED = ['name', 'email', 'message'];
const FILE_FIELDS = ['fileData', 'fileType', 'fileName'];
const MAX_FILE_B64 = 7 * 1024 * 1024; // ≈ 5 Mo de fichier une fois encodé en base64

function doGet(e) {
  return json({ message: 'hello world' });
}

function doPost(e) {
  try {
    const p = e.parameter;
    const lang = (p.lang || 'en').toLowerCase();

    if (REQUIRED.some(k => !p[k] || !p[k].trim())) {
      return reply(false, 'All fields are mandatory!', lang);
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(p.email)) {
      return reply(false, 'Invalid email address.', lang);
    }

    const attachments = [];
    if (p.fileData) {
      if (p.fileData.length > MAX_FILE_B64) {
        return reply(false, 'File too large (5 MB max).', lang);
      }
      attachments.push(Utilities.newBlob(
        Utilities.base64Decode(p.fileData),
        p.fileType || 'application/octet-stream',
        p.fileName || 'attachment'
      ));
    }

    let htmlBody = '<h3>Daily Email Quota Remaining: ' + MailApp.getRemainingDailyQuota() + '</h3>';
    for (const prop in p) {
      if (FILE_FIELDS.includes(prop)) continue;
      htmlBody += '<b>' + esc(prop) + '</b>&nbsp;<span style="color: cornflowerblue;">' + esc(p[prop]) + '</span><br>';
    }
    const to = Session.getEffectiveUser().getEmail();
    MailApp.sendEmail({
      to,
      replyTo: p.email,
      subject: 'My website Contact form',
      htmlBody,
      attachments
    });

    return reply(true, 'Thanks for contacting me.', lang);

  } catch (error) {
    console.log(error.message);
    return json({ ok: false, message: error.message });
  }
}

function reply(ok, msg, lang) {
  let message = msg;
  if (lang !== 'en') {
    try { message = LanguageApp.translate(msg, 'en', lang); } catch (_) {}
  }
  return json({ ok, message });
}

function json(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

function esc(s) {
  return String(s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;')
    .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}