# Employee Attendance Automation System

A TypeScript backend project for processing employee attendance records, detecting incomplete attendance, managing notification records, and generating PDF reports.

This educational project was developed with AI-assisted coding tools to explore backend automation, attendance processing, and system integrations.

## Technologies

- Node.js
- TypeScript
- Express.js
- SQLite
- REST APIs
- PDFKit
- Git & GitHub
- Node.js Test Runner

## Features

### 1. Attendance Processing

- Detect missing check-ins.
- Detect missing check-outs.
- Identify complete attendance records.
- Process sample employee attendance data.

### 2. Notification System

- Generate notification messages for incomplete attendance.
- Skip notifications for complete records.
- Prevent duplicate notification registration.
- Store notification records in SQLite.

### 3. PDF Reports

- Generate employee attendance reports.
- Include individual attendance details.
- Calculate attendance statistics.
- Export reports as PDF files.

### 4. REST API

The application provides four endpoints:

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/health` | Check server status |
| GET | `/attendance` | Retrieve sample attendance records |
| GET | `/attendance/summary` | Retrieve attendance statistics |
| GET | `/notifications` | Retrieve registered notifications |

### 5. Automated Testing

The project includes 14 automated tests covering:

- Attendance validation
- Notification generation
- Duplicate prevention
- SQLite notification registration

## Getting Started

### Prerequisites

- Node.js with built-in SQLite support
- npm

### Installation

```bash
git clone https://github.com/MohamedFarouk01/employee-attendance-automation.git
cd employee-attendance-automation
npm install
```

### Run the Application

```bash
npx tsx src/server.ts
```

The API runs locally at:

```text
http://localhost:3002
```

### Run the Attendance Demo

```bash
npx tsx src/index.ts
```

### Generate a PDF Report

```bash
npx tsx src/generateReport.ts
```

The report is saved to:

```text
output/attendance-report.pdf
```

### Run Automated Tests

```bash
npx tsx --test src/*.test.ts
```

## Project Architecture

```mermaid
flowchart TD
    A[Sample Attendance Data] --> B[Attendance Processing]
    B --> C[Attendance Status Detection]
    C --> D[Notification Generation]
    D --> E[SQLite Notification Registry]
```

The Express API provides access to attendance summaries and registered notification records.

## Learning Objectives

- Understand backend application workflows.
- Explore REST API concepts and implementations.
- Understand database storage and data persistence.
- Explore automation and notification logic.
- Learn about automated testing and debugging.
- Understand how different software components interact.

## Current Limitations

This project is an educational portfolio demonstration.

- Attendance records are currently sample data.
- Odoo integration is not implemented.
- WhatsApp messages are not actually sent.
- Notification records represent registration, not confirmed delivery.
- Automated scheduling is not implemented.
- Authentication and authorization are not implemented.
- The API is intended for local development, not public production deployment.

## Future Improvements

- Employee shift validation.
- Persistent attendance records.
- Background job scheduling.
- Notification delivery status tracking.
- Mock WhatsApp integration.
- API authentication and authorization.
- Additional automated tests.

## Privacy

This repository contains demonstration code and synthetic employee data.

It does not include proprietary company source code, production credentials, or real employee records.

## Author

**Mohamed Ayman**

Computer Science Student | Backend Development Enthusiast
