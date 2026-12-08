

const fs = require('fs/promises');
const path = require('path');

async function listFiles() {
    const files = await fs.readdir('.');

    for (const file of files) {
        const stat = await fs.stat(path.join('.', file));

        if (stat.isFile()) {
            console.log(`${file}: ${stat.size} bytes`);
        }
    }
}

listFiles();
