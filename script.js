(() => {
  const localPreview = ['localhost', '127.0.0.1', '[::1]'].includes(location.hostname);
  const format = bytes => bytes >= 1e9 ? (bytes / 1e9).toFixed(2) + ' GB' : (bytes / 1e6).toFixed(1) + ' MB';
  for (const key of ['installer', 'dataset']) {
    const item = window.DOWNLOADS?.[key];
    const button = document.getElementById(key + '-download');
    const status = document.getElementById(key + '-status');
    if (item?.bytes) document.getElementById(key + '-size').textContent = format(item.bytes);
    let url = item?.url?.trim() || '';
    if (!url && localPreview && item?.filename) url = '/downloads/' + encodeURIComponent(item.filename);
    let valid = false;
    try { valid = localPreview && url.startsWith('/downloads/') || new URL(url).protocol === 'https:'; } catch {}
    if (!valid) {
      button.removeAttribute('href');
      button.setAttribute('aria-disabled', 'true');
      button.setAttribute('tabindex', '-1');
      status.textContent = 'กำลังเตรียมไฟล์สำหรับดาวน์โหลด';
      continue;
    }
    button.href = url;
    button.setAttribute('download', item.filename);
    button.removeAttribute('aria-disabled');
    status.textContent = key === 'installer' ? 'Windows 64-bit · CPU edition · v1.0.0' : '5 ภาพต้นฉบับ · แตกไฟล์ ZIP ก่อนใช้งาน';
  }
})();
