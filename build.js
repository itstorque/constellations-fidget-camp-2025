const fs = require('fs');
const path = require('path');

const DIST_DIR = path.join(__dirname, 'dist');
const PUBLIC_DIR = path.join(__dirname, 'public');
const DATA_FILE = path.join(__dirname, 'constellation_data.json');

// Ensure dist directory exists
if (fs.existsSync(DIST_DIR)) {
    fs.rmSync(DIST_DIR, { recursive: true, force: true });
}
fs.mkdirSync(DIST_DIR);

// Copy public assets
fs.readdirSync(PUBLIC_DIR).forEach(file => {
    const src = path.join(PUBLIC_DIR, file);
    const dest = path.join(DIST_DIR, file);
    fs.copyFileSync(src, dest);
    console.log(`Copied ${file} to dist/`);
});

// Process and copy data
if (fs.existsSync(DATA_FILE)) {
    const rawData = JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
    let dataMap = {};
    
    if (Array.isArray(rawData)) {
        rawData.forEach(item => {
            if (item && item.id) {
                dataMap[item.id] = item;
            }
        });
    } else {
        dataMap = rawData;
    }

    fs.writeFileSync(path.join(DIST_DIR, 'data.json'), JSON.stringify(dataMap, null, 2));
    console.log(`Processed ${Array.isArray(rawData) ? rawData.length : 'object'} constellations into dist/data.json`);
} else {
    console.error('constellation_data.json not found!');
    fs.writeFileSync(path.join(DIST_DIR, 'data.json'), '{}');
}

console.log('Build complete!');
