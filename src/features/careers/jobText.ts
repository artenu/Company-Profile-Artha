/** HCGA sering menempel teks yang sudah punya bullet sendiri ("• Topik: penjelasan"). */
const BULLET = /^(?:[•·●○◦▪‣]\s*|[-–—*]\s+)/;
const TOPIC = /^([^:.]{2,60}):\s+(\S.*)$/;

export interface JobItem {
  topic: string | null;
  text: string;
}

export type JobBlock = { kind: 'text'; text: string } | { kind: 'list'; items: JobItem[] };

/** Membuang bullet tempelan dan memisahkan "Topik:" di awal supaya bisa ditebalkan. */
export function parseItem(line: string): JobItem {
  const text = line.trim().replace(BULLET, '');
  const match = text.match(TOPIC);
  return match ? { topic: match[1], text: match[2] } : { topic: null, text };
}

/** Mengubah deskripsi menjadi paragraf dan daftar, sesuai urutan aslinya. */
export function parseDescription(description: string): JobBlock[] {
  const blocks: JobBlock[] = [];
  for (const line of description.split('\n').map((value) => value.trim())) {
    if (!line) continue;
    if (!BULLET.test(line)) {
      blocks.push({ kind: 'text', text: line });
      continue;
    }
    const last = blocks[blocks.length - 1];
    if (last?.kind === 'list') last.items.push(parseItem(line));
    else blocks.push({ kind: 'list', items: [parseItem(line)] });
  }
  return blocks;
}
