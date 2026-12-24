const fs = require('fs');
const path = require('path');

const targetHexes = [
    /#142B49/gi,
    /#0B1F3A/gi,
    /#0E2038/gi,
    /#1C3B63/gi,
    /#1C3D6E/gi,
    /#132D52/gi
];

const replacementHex = '#677693';

function walkDir(dir) {
    const files = fs.readdirSync(dir);
    for (const file of files) {
        const fullPath = path.join(dir, file);
        const stat = fs.statSync(fullPath);
        if (stat.isDirectory()) {
            if (file !== 'node_modules' && file !== 'dist' && file !== '.git') {
                walkDir(fullPath);
            }
        } else if (stat.isFile()) {
            if (/\.(tsx|ts|jsx|js|html|css|json)$/.test(file)) {
                let content = fs.readFileSync(fullPath, 'utf8');
                let changed = false;
                for (const regex of targetHexes) {
                    if (regex.test(content)) {
                        content = content.replace(regex, replacementHex);
                        changed = true;
                    }
                }
                if (changed) {
                    fs.writeFileSync(fullPath, content, 'utf8');
                    console.log(`Updated: ${fullPath}`);
                }
            }
        }
    }
}

walkDir('.');
console.log('Theme update complete.');
