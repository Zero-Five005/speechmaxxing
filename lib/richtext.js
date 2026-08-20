// Konversi ringan teks markdown-ish (gaya ChatGPT/DeepSeek) jadi HTML aman.
// Cuma nangani pola yang paling umum: **bold**, *italic*, `code`, heading #,
// bullet "- ", dan garis pemisah "---". Semua teks di-escape dulu sebelum
// diproses supaya nggak ada HTML asing yang nyelip (aman buat innerHTML).

function escapeHtml(str) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

export function markdownishToHtml(rawText) {
  if (!rawText) return "";

  const lines = rawText.split(/\r\n|\r|\n/);

  const htmlLines = lines.map((rawLine) => {
    const trimmed = rawLine.trim();

    // Garis pemisah "---" jadi divider tipis
    if (/^-{3,}$/.test(trimmed)) {
      return '<div class="rich-hr"></div>';
    }

    let line = escapeHtml(rawLine);

    // Heading "### Judul" -> ditebalkan, tanda pagar dibuang
    const headingMatch = line.match(/^(#{1,6})\s+(.*)$/);
    if (headingMatch) {
      line = `<strong>${headingMatch[2]}</strong>`;
    }

    // Bold: **teks** atau __teks__
    line = line.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
    line = line.replace(/__([^_]+)__/g, "<strong>$1</strong>");

    // Italic: *teks* atau _teks_ (yang tersisa setelah bold diproses)
    line = line.replace(/(?<!\*)\*([^*\n]+)\*(?!\*)/g, "<em>$1</em>");
    line = line.replace(/(?<!_)_([^_\n]+)_(?!_)/g, "<em>$1</em>");

    // Inline code `teks`
    line = line.replace(/`([^`]+)`/g, "<code>$1</code>");

    // Bullet list "- teks" atau "* teks" di awal baris
    const bulletMatch = line.match(/^\s*[-*]\s+(.*)$/);
    if (bulletMatch) {
      line = `• ${bulletMatch[1]}`;
    }

    return line;
  });

  return htmlLines.join("<br>");
}

// Ambil versi teks polos dari HTML hasil rich text (dipakai kalau butuh
// plain text, misalnya validasi "apakah field ini kosong").
export function htmlToPlainText(html) {
  if (!html) return "";
  return html
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<div class="rich-hr"><\/div>/gi, "\n")
    .replace(/<[^>]+>/g, "")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .trim();
}
