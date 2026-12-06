const fs = require('fs');
const path = require('path');

// CRC32 implementation for Valve VPK v1 format
const crcTable = new Uint32Array(256);
for (let n = 0; n < 256; n++) {
  let c = n;
  for (let k = 0; k < 8; k++) {
    c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
  }
  crcTable[n] = c >>> 0;
}
function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    c = crcTable[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  }
  return (c ^ 0xffffffff) >>> 0;
}

const l4d2Dir = 'D:\\Left.4.Dead.2.v2.2.4.3\\Left.4.Dead.2.v2.2.4.3\\left4dead2';
const spawnerCode = fs.readFileSync(path.join(l4d2Dir, 'scripts', 'vscripts', 'omay_spawner.nut'));

// Files to pack into addons/omay_spawner.vpk (all under extension 'nut', path 'scripts/vscripts')
const files = [
  { name: 'director_base_addon', data: spawnerCode },
  { name: 'mapspawn', data: spawnerCode },
  { name: 'omay_spawner', data: spawnerCode }
];

// Build VPK v1 directory tree
const treeParts = [];
function pushCString(str) {
  treeParts.push(Buffer.from(str + '\0', 'utf8'));
}

// Extension: "nut"
pushCString('nut');
// Path: "scripts/vscripts"
pushCString('scripts/vscripts');

let currentDataOffset = 0;
const dataBlocks = [];

for (const f of files) {
  pushCString(f.name);
  const entryHdr = Buffer.alloc(18);
  entryHdr.writeUInt32LE(crc32(f.data), 0);       // CRC
  entryHdr.writeUInt16LE(0, 4);                   // PreloadBytes = 0
  entryHdr.writeUInt16LE(0x7fff, 6);              // ArchiveIndex = 0x7fff (in this file)
  entryHdr.writeUInt32LE(currentDataOffset, 8);   // EntryOffset
  entryHdr.writeUInt32LE(f.data.length, 12);      // EntryLength
  entryHdr.writeUInt16LE(0xffff, 16);             // Terminator = 0xffff
  treeParts.push(entryHdr);

  dataBlocks.push(f.data);
  currentDataOffset += f.data.length;
}

pushCString(''); // end of files in path
pushCString(''); // end of paths in ext
pushCString(''); // end of extensions

const treeBuf = Buffer.concat(treeParts);
const headerBuf = Buffer.alloc(12);
headerBuf.writeUInt32LE(0x55aa1234, 0); // VPK signature
headerBuf.writeUInt32LE(1, 4);          // Version 1
headerBuf.writeUInt32LE(treeBuf.length, 8);

const vpkBuf = Buffer.concat([headerBuf, treeBuf, ...dataBlocks]);
const addonsDir = path.join(l4d2Dir, 'addons');
if (!fs.existsSync(addonsDir)) fs.mkdirSync(addonsDir, { recursive: true });
const vpkPath = path.join(addonsDir, 'omay_spawner.vpk');
fs.writeFileSync(vpkPath, vpkBuf);

const addonListPath = path.join(l4d2Dir, 'addonlist.txt');
fs.writeFileSync(addonListPath, `"AddonList"\n{\n\t"omay_spawner.vpk"\t\t"1"\n}\n`, 'utf8');

console.log('[VPK] Created', vpkPath, 'size=', vpkBuf.length);
