<a id="top"></a>

🛒 Project 7 — E-commerce REST API Testing & Automation

!JavaScript !Postman !Newman !Node.js !REST API !Test Cases !Requests !E2E !GitHub Actions

Note: This project is part of my personal QA Automation portfolio.
📑 Table of Contents
Overview
Demo
Features
Tech Stack
Collection Structure
Test Coverage
Test Execution
GitHub Actions - CI
Test Reports
Conclusion
📖 Overview

A comprehensive REST API testing and automation project built with Postman, JavaScript, Node.js, and Newman, covering functional, negative, boundary, integration, and end-to-end testing scenarios.

The project automates the following REST API services:

👤 User Service
🏷️ Product Service
🛒 Order Service

In addition, the project contains dedicated End-to-End workflows that combine multiple services and validate complete business scenarios.

The test execution is automated using Newman, with a custom Node.js script for organizing and executing test suites. The project also integrates GitHub Actions to support manual test execution and automated testing on Pull Requests.

Application Under Test: TotalShiftLeft Demo

🎥 Demo

A short preview of the project.

<a href="https://dorusqa.github.io/assets/postman-demo.mp4">
▶️ Watch Demo
</a>

✨ Features
🛠️ Comprehensive API Validation — Positive, negative, boundary, business-rule, response, and JSON Schema validation.
🔢 Dynamic Test Data Generation — Unique test data generated at runtime using JavaScript and timestamps.
🔗 Request Chaining & Variables — Postman variables used to store and reuse dynamic IDs and data across requests and workflows.
📜 Pre-request & Post-response Scripts — JavaScript scripts used for test data generation, request setup, response validation, and variable management.
🔄 End-to-End Workflows — Multi-step business scenarios combining User, Product, and Order services.
🌐 Environment-Based Configuration — API configuration managed through Postman environment and collection variables.
⚙️ Automated Test Execution — Newman used to execute Postman collections from the command line.
📦 Node.js Test Runner — A custom JavaScript script (run-tests.js) used to organize and execute test suites.
📊 HTML Test Reports — Automated test reports generated using Newman HTML Extra Reporter.
🚀 GitHub Actions Integration — CI workflows supporting manual test execution and automated Pull Request validation.
🧰 Tech Stack
Tool / Technology	Purpose
🧪 Postman v10+	API testing and collection development
📜 JavaScript ES2022+	Test assertions and request scripting
🟢 Node.js v20	Test execution environment and automation scripting
📦 npm	Dependency management
⚡ Newman v6.2.3	Command-line execution of Postman collections
📊 Newman HTML Extra Reporter	HTML test report generation
🔌 REST API	System under test
📦 JSON	Request and response payloads
📐 JSON Schema	Response structure and data validation
🐙 Git & GitHub	Version control and repository management
🚀 GitHub Actions	Continuous Integration (CI) and automated test execution
📂 Collection Structure

The Postman collection is organized into service-level test suites and dedicated end-to-end workflows.

Each service contains test scenarios covering different HTTP operations, while E2E workflows contain multiple sequential steps that validate complete business processes.

text
E-commerce REST API Testing
│
├── 👤 User Service
│   ├── UserGetTests
│   ├── UserPostTests
│   ├── UserUpdateTests
│   └── UserDeleteTests
│
├── 🏷️ Product Service
│   ├── ProductGetTests
│   ├── ProductPostTests
│   ├── ProductUpdateTests
│   └── ProductDeleteTests
│
├── 🛒 Order Service
│   ├── OrderGetTests
│   ├── OrderPostTests
│   ├── OrderUpdateTests
│   └── OrderDeleteTests
│
└── 🔄 E2E Workflow
    ├── Complete Order Creation Flow
    ├── Update User Name Flow
    ├── Place Complete Order Before User Deletion Flow
    └── Create Order for a Product that is Out of Stock

📊 Test Coverage

The test suite covers both CRUD operations and a broad range of functional validation scenarios, including positive, negative, edge/boundary, response, and JSON Schema validation.

Area	Test Cases	API Requests	Testing Coverage
👤 User Service	16	16	CRUD · Positive · Negative · Edge/Boundary · Schema Validation
🏷️ Product Service	15	15	CRUD · Positive · Negative · Edge/Boundary · Schema Validation
🛒 Order Service	13	13	CRUD · Positive · Negative · Edge/Boundary · Schema Validation
🔄 E2E Workflows	4	16	End-to-End · Cross-service · Business Rules · Response Validation
Total	48	60	Functional · CRUD · Positive · Negative · Edge/Boundary · E2E · Schema Validation
▶️ Test Execution

The project supports two execution methods:

Local execution using Node.js and Newman.
Automated execution using GitHub Actions.
Prerequisites

Make sure the following tools are installed:

Node.js (v20 recommended)
npm (included with Node.js)
Postman (for collection development and manual execution)
Git
1. Clone the Repository
bash
git clone https://github.com/DoruSQA/Project-7-REST-API-Testing-Postman.git


Navigate to the project directory:

bash
cd Project-7-REST-API-Testing-Postman

2. Install Dependencies

Install the required Node.js dependencies:

bash
npm install


This installs Newman and Newman HTML Extra Reporter based on the project's package.json.

3. Execute Tests

Run the test execution script:

bash
node scripts/run-tests.js "Folder Name"


The script accepts a folder name as an argument and executes the corresponding test suite.

Available test modules:

bash
node scripts/run-tests.js "User Service"

node scripts/run-tests.js "Product Service"

node scripts/run-tests.js "Order Service"

node scripts/run-tests.js "E2E Workflow"


Note: Use the exact folder names expected by the test runner. The folder argument must match the actual project structure.

🚀 GitHub Actions - CI

The project integrates GitHub Actions to automate API test execution and provide continuous validation.

Two independent workflows are configured:

1. Manual Test Execution — workflow_dispatch

Workflow: API Module Tests

Allows selective execution of individual API test modules directly from GitHub Actions.

Available modules:

User Service
Product Service
Order Service
E2E Workflow

Execution steps:

Navigate to the repository's Actions tab.
Select the API Module Tests workflow.
Click Run workflow.
Select the desired test module from the dropdown.
Start the workflow.

Only the selected test module is executed.

2. Automated Pull Request Testing — pull_request

Workflow: API Tests - Pull Request

Automatically executes all API test modules when a Pull Request targeting the main branch is:

Opened.
Updated with new commits.
Reopened.

Execution steps:

Create a Pull Request targeting the main branch.
GitHub Actions automatically starts the CI workflow.
All four test suites are executed sequentially.
The workflow reports the execution status.
Newman HTML reports are uploaded as GitHub Actions artifacts.
CI Workflow Overview
text
                 GitHub Actions
                       │
          ┌────────────┴────────────┐
          │                         │
    Manual Execution          Pull Request
   workflow_dispatch           pull_request
          │                         │
   Select Test Module         Trigger CI Workflow
          │                         │
          │                  Execute All Suites
          │                         │
          │              ┌──────────┼──────────┐
          │              │          │          │
          │            User      Product     Order
          │           Service    Service    Service
          │              │          │          │
          │              └──────────┼──────────┘
          │                         │
          │                    E2E Workflow
          │                         │
          └────────────┬────────────┘
                       │
                Newman Execution
                       │
                HTML Test Reports
                       │
                GitHub Artifacts

📊 Test Reports

The project uses Newman HTML Extra Reporter to generate detailed HTML reports after test execution.

Reports provide information about:

Total requests executed.
Passed and failed assertions.
Test execution results.
Request and response details.
Execution statistics.
Accessing Reports

Local Execution

Generated HTML reports can be accessed from the configured reports directory.

GitHub Actions

After a workflow finishes:

Open the corresponding workflow run.
Navigate to the Artifacts section.
Download the generated API test report.
Extract and open the HTML report in a browser.

Reports are uploaded even when test execution fails, allowing failed test runs to be investigated.

🏁 Conclusion

The main focus of this project was to demonstrate my practical approach to REST API testing and automation, combining maintainable Postman test collections, JavaScript scripting, backend validation, and end-to-end application workflows.

By integrating Node.js, Newman, and GitHub Actions, the project extends beyond manual API testing and demonstrates automated test execution, selective test suite execution, CI integration, and HTML reporting.

Author: DoruSQA | LinkedIn

<p align="right"><a href="#top">Back to Top</a></p>