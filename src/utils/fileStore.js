const fs = require('fs/promises');
const fsSync = require('fs');
const path = require('path');
const { DATA_DIR } = require('../config/env');

const resolvePath = (filename) => path.resolve(process.cwd(), DATA_DIR, filename);

/**
 * Reads JSON data from a file.
 * return [] if file does not exist */
async function readJSON(filename) {
    try {
        const rawData = await fs.readFile(resolvePath(filename), 'utf-8');
        return JSON.parse(rawData);

    } catch (err) {
        if (err.code === 'ENOENT') {
            return [];
        }
        throw err;
    }
};

/**
 * Write data array to a JSON file 
 */
async function writeJSON(filename, data) {
    await fs.writeFile(resolvePath(filename), JSON.stringify(data, null, 2), 'utf-8');
};

/**
 * Ensure the data directory exists on startup.
 */

async function ensureDataDir() {
    const dirPath = path.resolve(process.cwd(), DATA_DIR);
    if (!fsSync.existsSync(dirPath)) {
        await fs.mkdir(dirPath, { recursive: true });
    }
}

module.exports = {
    readJSON,
    writeJSON,
    ensureDataDir,
};