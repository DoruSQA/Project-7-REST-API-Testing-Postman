
const newman = require("newman");
const fs = require("fs");
const path = require("path");

// Project paths
const ROOT = path.resolve(__dirname, "../E-Commerce REST API");

const COLLECTION = path.join(
    ROOT,
    "ShiftLeft-REST-API.postman_collection.json"
);

const ENVIRONMENT = path.join(
    ROOT,
    "QA env.postman_environment.json"
);

const REPORTS = path.resolve(ROOT, "..", "reports");

// Get folder/request from CLI
const testFolder = process.argv[2];

if (!testFolder) {
    console.error('Usage: node scripts/run-tests.js "Folder Name"');
    process.exit(1);
}

// Create reports directory
fs.mkdirSync(REPORTS, { recursive: true });

// Generate timestamp
const now = new Date();

const timestamp = [
    now.getFullYear(),
    String(now.getMonth() + 1).padStart(2, "0"),
    String(now.getDate()).padStart(2, "0")
].join("-") + "_" + [
    String(now.getHours()).padStart(2, "0"),
    String(now.getMinutes()).padStart(2, "0"),
    String(now.getSeconds()).padStart(2, "0")
].join("-");

// Sanitize report filename
const safeName = testFolder.replace(/[<>:"/\\|?*\x00-\x1F]/g, "-");

const reportPath = path.join(
    REPORTS,
    `${safeName}-${timestamp}.html`
);

console.log(`\nRunning tests: ${testFolder}`);
console.log(`Report: ${reportPath}\n`);

// Execute Newman
newman.run({
    collection: COLLECTION,
    environment: ENVIRONMENT,
    folder: [testFolder],
    reporters: ["cli", "htmlextra"],
    reporter: {
        htmlextra: {
            export: reportPath
        }
    }
}, (err, summary) => {

    if (err) {
        console.error("Newman execution error:", err);
        process.exitCode = 1;
        return;
    }

    console.log("\nExecution completed!");
    console.log(`HTML Report: ${reportPath}`);

    if (summary.run.failures.length > 0) {
        console.error(`Failed assertions/requests: ${summary.run.failures.length}`);
        process.exitCode = 1;
    } else {
        console.log("All tests passed!");
        process.exitCode = 0;
    }
});
