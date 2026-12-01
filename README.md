<a id="top"></a>
# 🛒 Project 7 — E-commerce REST API Testing with Postman

![JavaScript](https://img.shields.io/badge/JavaScript-ES2022%2B-yellow)
![Postman](https://img.shields.io/badge/Postman-v10%2B-orange)
![REST API](https://img.shields.io/badge/API-REST-blue)
![Test Cases](https://img.shields.io/badge/Test%20Cases-48-green)
![Requests](https://img.shields.io/badge/API%20Requests-60-purple)
![E2E](https://img.shields.io/badge/E2E%20Workflows-4-red)

> **Note:** This project is part of my personal QA Automation portfolio.

---

## Table of Contents 

- [Overview](#-overview)
- [Demo](#-demo)
- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Test Execution](#-test-execution)
- [Conclusion](#-conclusion)


---

## 📖 Overview

A comprehensive REST API testing project built with **Postman, JavaScript, Node.js, and Newman, ** covering functional, negative, integration, and end-to-end scenarios.
The collection automates the following REST API services:

* 👤 **User Service**
* 🏷️ **Product Service**
* 🛒 **Order Service**

In addition, the project contains dedicated **End-to-End workflows** that combine multiple services and validate complete business scenarios. 
The test execution is automated using Newman, with a custom Node.js script for organizing and executing test suites.

Application under test: [TotalShiftLeft Demo](https://demo.totalshiftleft.ai/ui) 

---

## 🎥 Demo

A short preview of the project. <br>

<a href="https://dorusqa.github.io/assets/postman-demo.mp4">
  ▶️ Watch Demo
</a>

---

## ✨ Features

- **Comprehensive API Validation** — Positive, negative, boundary, business-rule, response and JSON Schema validation.
- **Dynamic Test Data Generation** — Unique test data generated at runtime using JavaScript and timestamps.
- **Request Chaining & Variables** — Postman variables used to store and reuse dynamic IDs and data across requests and workflows.
- **Pre-request & Post-response Scripts** — JavaScript scripts used for test data generation, request setup, response validation and variable management.
- **Environment-Based Configuration** — API configuration managed through Postman environment and collection variables.
- **Test Reporting** — Automated test reports generated using Newman HTML Extra Reporter.
- **Console Output:** Structured execution output directly in the console.
- Test execution control through **Newman CLI.**
- **GitHub Actions CI:** Two workflows for automated test execution (one manually triggered and one triggered on Pull Requests).

---

## 🧰 Tech Stack

| Tool / Technology | Purpose |
|-------------------|---------|
| 🟢 **Node.js v20+** | Test execution environment and automation scripting |
| 📦 **npm** | Dependency management |
| 🧪 **Postman v10+** | API testing and collection execution |
| ⚡ **Newman v6.2.3** | Command-line execution of Postman collections |
| 📊 **Newman HTML Extra Reporter**| HTML test report generation |
| 📜 **JavaScript ES2022+** | Test assertions and request scripting |
| 🔌 **REST API** | System under test |
| 📦 **JSON** | Request and response payloads |
| 📐 **JSON Schema** | Response structure and data validation |


---

## Test Execution

### Manual Execution 
The project supports both **manual test execution through Postman** and **automated test execution using Node.js and Newman.**

1. **Import Files**
   - Collection: `ShiftLeft-REST-API.postman_collection`
   - Environment: `QA env.postman_environment`

2. **Set Up**
   - Select `QA` environment in Postman.

3. **Execute**
   - Run requests or folders individually or via **Collection Runner**

### Automated Execution 
The project includes a **custom Node.js execution script** that allows test suites to be executed independently or as part of an automated workflow.

#### Run All Tests (Default - Smoke Suite)

```bash
# All Tests (48 tests)
node scripts/run-tests.js "tests"
```

#### Run Specific Service Tests

```bash
# Product Service (16 tests)
node scripts/run-tests.js "Product Service"

# User Service (15 tests) 
node scripts/run-tests.js "User Service"
```

#### Run Specific Test Case

```bash
# Test case ful name
node scripts/run-tests.js "TC-1: Get all users"
```

---

## Reports and Execution Output

### Reports

Test execution reports are generated using **Newman HTML Extra Reporter** and saved in the reports/` directory.

<details>
<summary>📊 <strong>Console output</strong></summary>

<br>

![Cucumber Report](docs/console-output-preview.jpg)

</details>

### Console Output

The project implements a custom logging mechanism using JavaScript in Postman's Scripts tab, providing centralized visibility into API test execution.

<details>
<summary>📝 <strong>Logs Preview</strong></summary>

<br>

![Console Output](docs/console-output.jpg)

</details>

---


## Conclusion

The main focus of this project was to demonstrate my practical approach to REST API automation with Postman, 
combining maintainable API tests, backend validation, and end-to-end application workflows.

**Author:** [DoruSQA](https://github.com/DoruSQA) | [LinkedIn](https://www.linkedin.com/in/sava-doru/)
<p align="right"><a href="#top">Back to Top</a></p>
