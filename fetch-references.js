#!/usr/bin/env node
// Build script: pre-fetches all CCC paragraphs and Scripture verses
// Run: node fetch-references.js
// Output: src/references.json

const fs = require('fs');
const http = require('http');
const https = require('https');

// All references extracted from SIN_DATABASE in main.js
const REFS = [
  // Commandment 1
  { type: "ccc", id: "2088" }, { type: "scripture", id: "hebrews 11:6" },
  { type: "ccc", id: "2111" },
  { type: "ccc", id: "2120" },
  { type: "scripture", id: "exodus 20:3-5" }, { type: "ccc", id: "2112" },
  { type: "scripture", id: "deuteronomy 18:10-12" }, { type: "ccc", id: "2116" },
  { type: "ccc", id: "2123" }, { type: "scripture", id: "romans 1:20" },
  { type: "ccc", id: "2091" },
  { type: "ccc", id: "2092" },
  { type: "scripture", id: "revelation 3:15-16" }, { type: "ccc", id: "2094" },
  { type: "scripture", id: "1 thessalonians 5:17" }, { type: "ccc", id: "2098" },
  { type: "scripture", id: "1 thessalonians 5:18" },
  // Commandment 2
  { type: "ccc", id: "2148" }, { type: "scripture", id: "leviticus 24:16" },
  { type: "scripture", id: "exodus 20:7" }, { type: "ccc", id: "2146" },
  { type: "scripture", id: "ephesians 4:29" }, { type: "ccc", id: "2149" },
  { type: "scripture", id: "matthew 5:33-34" }, { type: "ccc", id: "2152" },
  { type: "scripture", id: "ecclesiastes 5:4-5" }, { type: "ccc", id: "2101" },
  // Commandment 3
  { type: "ccc", id: "2181" }, { type: "scripture", id: "hebrews 10:25" },
  { type: "ccc", id: "2180" },
  { type: "ccc", id: "2183" },
  { type: "scripture", id: "exodus 20:8-10" }, { type: "ccc", id: "2185" },
  { type: "scripture", id: "1 corinthians 11:27-29" }, { type: "ccc", id: "1385" },
  // Commandment 4
  { type: "scripture", id: "ephesians 6:1-3" }, { type: "ccc", id: "2216" },
  { type: "scripture", id: "exodus 20:12" }, { type: "ccc", id: "2215" },
  { type: "scripture", id: "1 timothy 5:8" }, { type: "ccc", id: "2218" },
  { type: "scripture", id: "deuteronomy 6:6-7" }, { type: "ccc", id: "2221" },
  { type: "ccc", id: "2223" },
  { type: "scripture", id: "romans 13:1-2" }, { type: "ccc", id: "2238" },
  { type: "scripture", id: "proverbs 23:22" },
  // Commandment 5
  { type: "scripture", id: "exodus 20:13" }, { type: "ccc", id: "2261" },
  { type: "scripture", id: "jeremiah 1:5" }, { type: "ccc", id: "2270" },
  { type: "ccc", id: "2277" },
  { type: "ccc", id: "2280" },
  { type: "scripture", id: "matthew 5:22" }, { type: "ccc", id: "2302" },
  { type: "scripture", id: "1 john 3:15" }, { type: "ccc", id: "2303" },
  { type: "ccc", id: "2297" },
  { type: "scripture", id: "ephesians 4:31" },
  { type: "scripture", id: "matthew 18:6-7" }, { type: "ccc", id: "2284" },
  { type: "scripture", id: "1 corinthians 6:19-20" }, { type: "ccc", id: "2291" },
  { type: "scripture", id: "proverbs 23:20-21" }, { type: "ccc", id: "2290" },
  { type: "scripture", id: "matthew 6:14-15" }, { type: "ccc", id: "2840" },
  { type: "ccc", id: "2288" },
  // Commandment 6
  { type: "scripture", id: "exodus 20:14" }, { type: "ccc", id: "2380" },
  { type: "scripture", id: "1 corinthians 6:18-20" }, { type: "ccc", id: "2353" },
  { type: "scripture", id: "matthew 5:28" }, { type: "ccc", id: "2354" },
  { type: "ccc", id: "2352" },
  { type: "ccc", id: "2370" },
  { type: "scripture", id: "romans 1:26-27" }, { type: "ccc", id: "2357" },
  { type: "scripture", id: "1 timothy 2:9" }, { type: "ccc", id: "2521" },
  { type: "scripture", id: "ephesians 5:3-4" },
  { type: "scripture", id: "hebrews 13:4" },
  { type: "scripture", id: "philippians 4:8" },
  // Commandment 7
  { type: "scripture", id: "exodus 20:15" }, { type: "ccc", id: "2408" },
  { type: "scripture", id: "leviticus 19:11" }, { type: "ccc", id: "2409" },
  { type: "scripture", id: "romans 13:7-8" }, { type: "ccc", id: "2411" },
  { type: "ccc", id: "2412" },
  { type: "ccc", id: "2405" },
  { type: "scripture", id: "matthew 22:21" }, { type: "ccc", id: "2436" },
  { type: "scripture", id: "james 5:4" }, { type: "ccc", id: "2434" },
  { type: "scripture", id: "luke 19:8" },
  { type: "scripture", id: "matthew 25:41-43" }, { type: "ccc", id: "2447" },
  // Commandment 8
  { type: "scripture", id: "exodus 20:16" }, { type: "ccc", id: "2482" },
  { type: "scripture", id: "proverbs 11:9" }, { type: "ccc", id: "2477" },
  { type: "scripture", id: "sirach 21:28" },
  { type: "scripture", id: "proverbs 16:28" },
  { type: "scripture", id: "matthew 7:1-2" },
  { type: "scripture", id: "proverbs 26:28" }, { type: "ccc", id: "2480" },
  { type: "scripture", id: "proverbs 27:2" }, { type: "ccc", id: "2481" },
  { type: "scripture", id: "proverbs 11:13" }, { type: "ccc", id: "2489" },
  { type: "scripture", id: "proverbs 19:5" }, { type: "ccc", id: "2476" },
  // Commandment 9
  { type: "ccc", id: "2528" },
  { type: "ccc", id: "2529" },
  { type: "scripture", id: "job 31:1" },
  { type: "ccc", id: "2517" },
  // Commandment 10
  { type: "scripture", id: "galatians 5:26" }, { type: "ccc", id: "2539" },
  { type: "scripture", id: "1 timothy 6:10" }, { type: "ccc", id: "2536" },
  { type: "scripture", id: "matthew 6:19-21" },
  { type: "scripture", id: "proverbs 14:30" },
  { type: "scripture", id: "philippians 4:11-12" }, { type: "ccc", id: "2547" },
  { type: "scripture", id: "exodus 20:17" }, { type: "ccc", id: "2534" },
];

// Deduplicate
const seen = new Set();
const uniqueRefs = REFS.filter(r => {
  const key = `${r.type}:${r.id}`;
  if (seen.has(key)) return false;
  seen.add(key);
  return true;
});

const BOOK_MAP = {
  'genesis':'genesis','exodus':'exodus','leviticus':'leviticus','numbers':'numbers',
  'deuteronomy':'deuteronomy','joshua':'joshua','judges':'judges','ruth':'ruth',
  '1 samuel':'1samuel','2 samuel':'2samuel','1 kings':'1kings','2 kings':'2kings',
  '1 chronicles':'1chronicles','2 chronicles':'2chronicles','ezra':'ezra',
  'nehemiah':'nehemiah','esther':'esther','job':'job','psalms':'psalms',
  'proverbs':'proverbs','ecclesiastes':'ecclesiastes','song of solomon':'songofsolomon',
  'sirach':'sirach','wisdom':'wisdom',
  'isaiah':'isaiah','jeremiah':'jeremiah','lamentations':'lamentations',
  'ezekiel':'ezekiel','daniel':'daniel','hosea':'hosea','joel':'joel','amos':'amos',
  'obadiah':'obadiah','jonah':'jonah','micah':'micah','nahum':'nahum',
  'habakkuk':'habakkuk','zephaniah':'zephaniah','haggai':'haggai','zechariah':'zechariah',
  'malachi':'malachi','matthew':'matthew','mark':'mark','luke':'luke','john':'john',
  'acts':'acts','romans':'romans','1 corinthians':'1corinthians','2 corinthians':'2corinthians',
  'galatians':'galatians','ephesians':'ephesians','philippians':'philippians',
  'colossians':'colossians','1 thessalonians':'1thessalonians','2 thessalonians':'2thessalonians',
  '1 timothy':'1timothy','2 timothy':'2timothy','titus':'titus','philemon':'philemon',
  'hebrews':'hebrews','james':'james','1 peter':'1peter','2 peter':'2peter',
  '1 john':'1john','2 john':'2john','3 john':'3john','jude':'jude','revelation':'revelation'
};

function httpGet(url) {
  return new Promise((resolve, reject) => {
    const client = url.startsWith('https') ? https : http;
    client.get(url, { timeout: 15000 }, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => resolve({ status: res.statusCode, body: data }));
    }).on('error', reject);
  });
}

function parseScriptureRef(id) {
  const match = id.match(/^(.+?)\s+(\d+):(\d+)(?:-(\d+))?$/);
  if (!match) return null;
  const bookKey = match[1].toLowerCase();
  const book = BOOK_MAP[bookKey] || bookKey.replace(/\s+/g, '');
  return { book, chapter: parseInt(match[2]), startVerse: parseInt(match[3]), endVerse: match[4] ? parseInt(match[4]) : parseInt(match[3]) };
}

async function fetchScripture(id) {
  const parsed = parseScriptureRef(id);
  if (!parsed) return { error: `Invalid ref: ${id}` };

  const verses = [];
  for (let v = parsed.startVerse; v <= parsed.endVerse; v++) {
    const url = `https://cdn.jsdelivr.net/gh/wldeh/bible-api/bibles/en-dra/books/${parsed.book}/chapters/${parsed.chapter}/verses/${v}.json`;
    try {
      const res = await httpGet(url);
      if (res.status !== 200) { verses.push({ verse: v, text: `[error: HTTP ${res.status}]` }); continue; }
      const data = JSON.parse(res.body);
      verses.push({ verse: data.verse || v, text: data.text });
    } catch (e) {
      verses.push({ verse: v, text: `[error: ${e.message}]` });
    }
  }
  const text = verses.map(v => `<sup>${v.verse}</sup>${v.text}`).join(' ');
  return { text, translation: 'Douay-Rheims' };
}

async function fetchCCC(id) {
  const url = `http://www.scborromeo.org/ccc/para/${id}.htm`;
  try {
    const res = await httpGet(url);
    if (res.status !== 200) return { error: `HTTP ${res.status}` };

    const html = res.body;
    const startIdx = html.indexOf('<td class=text>');
    if (startIdx === -1) return { error: 'Could not find paragraph in HTML' };

    const after = html.substring(startIdx + 15);
    const endIdx = after.indexOf('</td>');
    if (endIdx === -1) return { error: 'Could not find end of paragraph' };

    const raw = after.substring(0, endIdx);
    // Strip HTML tags
    let text = raw.replace(/<[^>]+>/g, '');
    // Normalize whitespace
    text = text.replace(/\s+/g, ' ').trim();
    return { text };
  } catch (e) {
    return { error: e.message };
  }
}

async function main() {
  const results = {};
  const total = uniqueRefs.length;
  let done = 0;

  for (const ref of uniqueRefs) {
    const key = `${ref.type}:${ref.id}`;
    process.stdout.write(`[${++done}/${total}] Fetching ${key}...`);

    if (ref.type === 'scripture') {
      results[key] = await fetchScripture(ref.id);
    } else if (ref.type === 'ccc') {
      results[key] = await fetchCCC(ref.id);
    }

    const ok = results[key].error ? ' FAILED' : ' OK';
    console.log(ok);

    // Rate limit: small delay between requests
    await new Promise(r => setTimeout(r, 200));
  }

  const outPath = __dirname + '/src/references.json';
  fs.writeFileSync(outPath, JSON.stringify(results, null, 2));
  console.log(`\nDone! Wrote ${Object.keys(results).length} references to ${outPath}`);

  const errors = Object.entries(results).filter(([k, v]) => v.error);
  if (errors.length > 0) {
    console.log(`\n${errors.length} errors:`);
    errors.forEach(([k, v]) => console.log(`  ${k}: ${v.error}`));
  }
}

main().catch(console.error);
