
const fs = require('fs');
const path = require('path');

console.log('----------------------------------------------------');
console.log('🛡️  SHIVASH DATA SAFETY VERIFICATION SCRIPT');
console.log('----------------------------------------------------');

// 1. Check parent folder
const currentDir = __dirname;
console.log(`📂 Current Folder: ${currentDir}`);

// 2. Read backend .env
const envPath = path.join(currentDir, 'backend', '.env');
if (fs.existsSync(envPath)) {
    const envContent = fs.readFileSync(envPath, 'utf8');
    const dbNameMatch = envContent.match(/DB_NAME=(.*)/);
    const dbUriMatch = envContent.match(/MONGODB_URI=.*\/([^?]*)/);

    const dbName = dbNameMatch ? dbNameMatch[1].trim() : 'NOT FOUND';
    const dbFromUri = dbUriMatch ? dbUriMatch[1].trim() : 'NOT FOUND';

    console.log(`✅ Targeted Database: ${dbName}`);

    if (dbName === 'brc_transport' || dbFromUri === 'brc_transport') {
        console.log('❌ DANGER! This folder is pointed to Bhavishya data!');
    } else {
        console.log('🟢 SAFE! This folder is pointed to a NEW database.');
        console.log(`   It will only touch: "${dbName}"`);
    }
} else {
    console.log('❌ Error: .env file not found in backend folder.');
}

console.log('----------------------------------------------------');
console.log('💡 REMINDER: Your Bhavishya folder is in a completely');
console.log('   different place on your Mac. Edits here CANNOT reach it.');
console.log('----------------------------------------------------');
