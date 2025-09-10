const fs = require('fs');
const path = require('path');

const validTypes = ['major', 'minor', 'patch'];

// Get bump type from CLI args, default to 'patch'
const bumpType = process.argv[2] && validTypes.includes(process.argv[2].toLowerCase())
    ? process.argv[2].toLowerCase()
    : 'patch';

const packagePath = path.join(__dirname, 'package.json');

function bumpVersion(version, type) {
    const parts = version.split('.').map(Number);

    switch(type) {
        case 'major':
            parts[0]++;
            parts[1] = 0;
            parts[2] = 0;
            break;
        case 'minor':
            parts[1]++;
            parts[2] = 0;
            break;
        case 'patch':
            parts[2]++;
            break;
    }
    return parts.join('.');
}

try {
    const packageJsonversion = JSON.parse(fs.readFileSync(packagePath, 'utf8'));

    if (!packageJson.version) {
        console.error('No version field found in package.json');
        process.exit(1);
    }

    const oldVersion = packageJson.version;
    const newVersion = bumpVersion(oldVersion, bumpType);

    packageJson.version = newVersion;

    fs.writeFileSync(packagePath, JSON.stringify(packageJson, null, 2));

    console.log('Version bumped from ${oldVersion} to ${newVersion}');
}   catch (err) {
    console.error('Error bumping version:', err);
    process.exit(1);
}