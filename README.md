# Robotic Arm Package Dispatcher

A high-performance TypeScript utility designed for Smarter Technology’s robotic automation factory. This module implements the sorting logic required to dispatch packages to the correct stacks based on dimensions (cm) and mass (kg).

---

- This project is built using **Node.js 23.6+ Native TypeScript** support.
  
---

## 📦 Sorting Criteria

Packages are dispatched into one of three stacks based on the following rules:

| Stack | Criteria |
| :--- | :--- |
| **STANDARD** | Not bulky and not heavy. |
| **SPECIAL** | **Bulky** (Volume ≥ 1,000,000 cm³ OR any dimension ≥ 150 cm) OR **Heavy** (Mass ≥ 20 kg). |
| **REJECTED** | Both **Bulky** AND **Heavy**. |

---

## 🛠️ Getting Started

### Prerequisites
- **Node.js**: v23.6.0 or higher
- **NPM**: v10.0.0+

### Installation
```bash
npm install
```

### Running the Project
To run the main logic:
```bash
npm start
```

### Running Tests
The project uses the built-in Node.js test runner (no Jest/Mocha required):
```bash
npm test
```
---

## Author
**Riham Nour** *Lead Software Engineer*
