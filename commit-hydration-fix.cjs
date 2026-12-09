const { execSync } = require('child_process');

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
    execSync(`${gitCmd} add "app/src/main/java/com/multiai/browser/scraper/TranscriptExtractor.kt"`, { cwd: __dirname, stdio: 'inherit' });
    execSync(`${gitCmd} add "app/src/main/java/com/multiai/browser/ui/BrowserViewModel.kt"`, { cwd: __dirname, stdio: 'inherit' });
    execSync(`${gitCmd} add "app/src/test/java/com/multiai/browser/TranscriptExtractorTest.kt"`, { cwd: __dirname, stdio: 'inherit' });
    execSync(`${gitCmd} add "src/data/androidProjectFiles.ts"`, { cwd: __dirname, stdio: 'inherit' });
    
    // Commit
    const message = `Fix hydration_limit_without_history_boundary on massive Gemini threads

- Adaptive budget: extend maxIterations +50 (up to 400) when new turns load past 75% threshold
- Gemini top detection: 2.5s spinnerless settle at scrollTop ≤2 via topSettleStartedAt timestamp
- Best-effort fallback: log ceiling reached, save captured turns with prepended note instead of throwing
- Note text: "> **Note:** Reached maximum scroll hydration safety limit; oldest turns may be omitted from this export."
- Pass reachedHistoryBoundary flag through parseEvaluateJavascriptResult -> formatTranscriptMarkdown
- Update test assertions for new hydration script features`;
    
    execSync(`${gitCmd} commit -m "${message.replace(/"/g, '\\"')}"`, { cwd: __dirname, stdio: 'inherit' });
    
    console.log('Changes committed successfully');
} catch (error) {
    console.error('Error:', error.message);
    process.exit(1);
}
