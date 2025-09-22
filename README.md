# 🎲 Combinations Generator API

A backend service that generates and manages **unique item combinations**.  
Built with **Node.js** and **Express**, using **MySQL** as the database.  

---

## 🚀 Tech Stack
- **Language:** JavaScript (Node.js)  
- **Framework:** Express.js  
- **Database:** MySQL  
- **Tools:** Nodemon, dotenv  

---

## ✨ Features
- 🔄 Generate all possible unique combinations from input sets  
- 📦 Save generated combinations to MySQL database  
- 🔍 Query existing combinations with filters  
- 🛡 Validation to prevent duplicates  
- ⚡ Efficient combination logic implementation  

---
🛠 Installation & Setup

git clone https://github.com/Ashottorosyan95/combinations-test-task.git
cd combinations-test-task

npm run dev

---

## 📷 Example

### Input  

{
  "sets": [
    ["A1", "A2"],
    ["B1", "B2"]
  ]
}

### Output

[
  ["A1", "B1"],
  ["A1", "B2"],
  ["A2", "B1"],
  ["A2", "B2"]
]
