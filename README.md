<a id="top"></a>
# 🛒 Project 7 — E-commerce REST API Testing with Postman

![JavaScript](https://img.shields.io/badge/JavaScript-ES2022%2B-yellow)
![Postman](https://img.shields.io/badge/Postman-v10%2B-orange)
![REST API](https://img.shields.io/badge/API-REST-blue)
![Test Cases](https://img.shields.io/badge/Test%20Cases-48-green)
![Requests](https://img.shields.io/badge/API%20Requests-60-purple)
![E2E](https://img.shields.io/badge/E2E%20Workflows-4-red)
![Newman](https://img.shields.io/badge/Newman-v6.2.3-brightgreen)
![Node.js](https://img.shields.io/badge/Node.js-v20%2B-green)
![npm](https://img.shields.io/badge/npm-v10%2B-red)
[![GitHub Actions](https://github.com/DoruSQA/Project-7-REST-API-Testing-Postman/actions/workflows/api-tests.yml/badge.svg)](https://github.com/DoruSQA/Project-7-REST-API-Testing-Postman/actions/workflows/api-tests.yml)

> **Note:** This project is part of my personal QA Automation portfolio.

---

## Table of Contents 

- [Overview](#-overview)
- [Tech Stack](#-tech-stack)
- [Features](#-features)
- [Prerequisites](#prerequisites)
- [Test Execution](#test-execution)
- [Reports and Output](#reports-and-execution-output)
- [Conclusion](#-conclusion)

---

## 📖 Overview

A comprehensive REST API testing project built with **Postman, JavaScript, Node.js, npm and Newman** covering functional, negative, integration, and end-to-end scenarios.
The collection automates the following areas:

- **User Service**
- **Product Service**
- **Order Service**
- **End-to-End workflow**

Application under test: [TotalShiftLeft Demo](https://demo.totalshiftleft.ai/ui) 

A short <a href="https://dorusqa.github.io/assets/postman-demo.mp4">▶️demo</a> of the project.

---

## 🛠️ Tech Stack

| Tool / Technology | Purpose |
|-------------------|---------|
| Node.js v20+ | Test execution environment and automation scripting |
| npm | Dependency management |
| Postman v10+ | API testing and collection execution |
| Newman v6.2.3 | Command-line execution of Postman collections |
| Newman HTML Extra Reporter| HTML test report generation |
| JavaScript ES2022+ | Test assertions and request scripting |
| GitHub Actions | Continuous Integration (CI) |

---

## ✨ Features

- **Comprehensive API Validation:** Positive, negative, boundary, business-rule, response and JSON Schema validation.
- **Request Chaining & Variables:** Postman variables used to store and reuse dynamic IDs and data across requests and workflows.
- **Pre-request & Post-response Scripts:** JavaScript scripts used for test data generation, request setup, response validation and variable management.
- **Environment-Based Configuration:** API configuration managed through Postman environment and collection variables.
- **Test Reporting:** Automated test reports generated using Newman HTML Extra Reporter.
- **Console Output:** Structured execution output directly in the console.
- Test execution control through **Newman CLI.**
- **GitHub Actions CI:** Two workflows for automated test execution (one manually triggered and one triggered on Pull Requests).

---

## 📋 Prerequisites

Before running the tests, make sure the following tools are installed:

- **Node.js v20+** – JavaScript runtime environment.
- **npm v10+** – Package manager (included with Node.js).
- **Postman** – For importing, viewing and manually executing the API collection.

**Note:** Newman and Newman HTML Extra Reporter are installed automatically through npm using the project's `package.json`.

---

## ⚙️ Test Execution

The project supports two execution approaches: **manual execution through Postman** and **automated execution through Newman CLI**.

### Manual Execution (Postman)

For manual test execution:

1. Import the Postman collection into Postman.
2. Import the QA environment.
3. Select the QA environment and execute the desired requests or collection.

### Automated Execution (Newman)

Automated test execution is handled **by Newman through a custom Node.js script,** allowing test suites to be executed independently or as part of an automated workflow.

**Run All Tests**

```bash
# All Tests (48 tests)
node scripts/run-tests.js "tests"
```

**Run Specific REST Service**

```bash
# Product Service (16 tests)
node scripts/run-tests.js "Product Service"

# User Service (15 tests)
node scripts/run-tests.js "User Service"
```

**Run Specific Test Case**

```bash
# Test case full name
node scripts/run-tests.js "TC-1: Get all users"
```

---

## 📊 Reports and Execution Output

### Reports

Test execution reports are generated using **Newman HTML Extra Reporter** and saved in the `reports/` directory.

<details>
<summary>📊 <strong>Report preview</strong></summary>

<br>

![Newman HTML Report](docs/report-preview.jpg)

</details>

### Console Output

The project implements a custom logging mechanism using JavaScript in Postman's Scripts tab, providing centralized visibility into API test execution.

<details>
<summary>📝 <strong>Logs Preview</strong></summary>

<br>

![Console Output](docs/console-output-preview.jpg)

</details>

---


## 🎯 Conclusion

The main focus of this project was to demonstrate my practical approach to REST API test automation using Postman and JavaScript, combined with Node.js and Newman for automated test execution, dependency management, reporting, and CI integration.
The project brings together maintainable API tests, backend validation, and end-to-end application workflows, supported by a custom test execution script and automated reporting.

**Author:** [DoruSQA](https://github.com/DoruSQA) | [LinkedIn](https://www.linkedin.com/in/sava-doru/)
<p align="right"><a href="#top">Back to Top</a></p>