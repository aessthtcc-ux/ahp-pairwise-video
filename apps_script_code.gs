/**
 * Apps Script — Penerima Submission AHP Pairwise Comparison OMG-DIVE
 * Cara pakai: salin seluruh kode ini ke Extensions > Apps Script
 * di Google Sheet tujuan, lalu Deploy sebagai Web App (Execute as: Me,
 * Who has access: Anyone). Lihat README_GOOGLE_SHEETS.md untuk detail.
 */

function doPost(e) {
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    var data = JSON.parse(e.postData.contents);

    // Validasi dasar — jangan terima baris kosong
    if (!data.nama || String(data.nama).trim() === '') {
      return ContentService.createTextOutput(
        JSON.stringify({ok: false, error: 'Nama wajib diisi'})
      ).setMimeType(ContentService.MimeType.JSON);
    }

    var weights = data.weights || [];
    var row = [
      new Date(),                          // Timestamp server
      data.nama || '',                     // Nama
      data.jabatan || '',                  // Jabatan
      data.tanggal || '',                  // Tanggal pengisian
      (weights[0]*100).toFixed(2) || '',   // W1 %
      (weights[1]*100).toFixed(2) || '',   // W2 %
      (weights[2]*100).toFixed(2) || '',   // W3 %
      (weights[3]*100).toFixed(2) || '',   // W4 %
      (weights[4]*100).toFixed(2) || '',   // W5 %
      (weights[5]*100).toFixed(2) || '',   // W6 %
      (weights[6]*100).toFixed(2) || '',   // W7 %
      data.lambdaMax || '',                // Lambda Max
      data.ci || '',                       // CI
      data.cr || '',                       // CR
      data.isConsistent ? 'Konsisten' : 'Tidak Konsisten', // Status
      JSON.stringify(data.matrix || [])    // Matrix JSON (cadangan lengkap)
    ];

    sheet.appendRow(row);

    return ContentService.createTextOutput(
      JSON.stringify({ok: true})
    ).setMimeType(ContentService.MimeType.JSON);

  } catch (err) {
    return ContentService.createTextOutput(
      JSON.stringify({ok: false, error: err.message})
    ).setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet(e) {
  return ContentService.createTextOutput(
    JSON.stringify({ok: true, message: 'Endpoint AHP OMG-DIVE aktif. Gunakan POST untuk mengirim data.'})
  ).setMimeType(ContentService.MimeType.JSON);
}
