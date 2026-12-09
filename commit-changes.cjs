const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

// Try to find git
const gitPaths = [
    'git',
    'C:\\Program Files\\Git\\cmd\\git.exe',
    'C:\\Program Files (x86)\\Git\\cmd\\git.exe',
    'C:\\Program Files\\Git\\bin\\git.exe',
];

let gitCmd = null;
for (const gitPath of gitPaths) {
    try {
        execSync(`"${gitPath}" --version`, { stdio: 'ignore' });
        gitCmd = gitPath.includes(' ') ? `"${gitPath}"` : gitPath;
        break;
    } catch (e) {
        // try next
    }
}

if (!gitCmd) {
    console.error('Git not found');
    process.exit(1);
}

try {
    // Add files
    execSync(`${gitCmd} add "app/src/main/java/com/multiai/browser/ui/SettingsScreen.kt"`, { cwd: __dirname, stdio: 'inherit' });
    execSync(`${gitCmd} add "src/data/androidProjectFiles.ts"`, { cwd: __dirname, stdio: 'inherit' });
    
    // Commit
    execSync(`${gitCmd} commit -m "Optimize API profiles settings UI

- Add status badges (Active/Inactive, Model selected, Connection test result)
- Improve visual hierarchy with FilterChips showing profile status at a glance
- Compact layout with 'Move Up ↑' and 'Move Down ↓' buttons for priority reordering
- Better spacing with Material 3 card design
- Cleaner button labels ('Fetch Models' instead of 'Fetch Supported Models', 'Test' instead of 'Test Connection')
- Model search results now in a contained surface with max 6 results instead of 8
- Supporting text on Model ID field
- Better mobile layout with equal-weight buttons in rows"`, { cwd: __dirname, stdio: 'inherit' });
    
    console.log('Changes committed successfully');
} catch (error) {
    console.error('Error:', error.message);
    process.exit(1);
}
