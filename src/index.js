const express = require('express');
const mysql = require('mysql2/promise');
const bodyParser = require('body-parser');
const dbConfig = require('./config');

const app = express();
app.use(bodyParser.json());

const generateItems = (input) => {
  let counter = {};
  const result = [];
  for (let i = 0; i < input.length; i++) {
    const letter = String.fromCharCode(65 + i);
    counter[letter] = 1;
    for (let j = 0; j < input[i]; j++) {
      result.push(`${letter}${counter[letter]++}`);
    }
  }
  return result;
};

const getValidCombinations = (items, length) => {
  const results = [];
  const helper = (start, path) => {
    if (path.length === length) {
      const prefixes = new Set(path.map(i => i[0]));
      if (prefixes.size === path.length) results.push([...path]);
      return;
    }
    for (let i = start; i < items.length; i++) {
      path.push(items[i]);
      helper(i + 1, path);
      path.pop();
    }
  };
  helper(0, []);
  return results;
};
  

app.post('/generate', async (req, res) => {
  const { items: input, length } = req.body;
  const items = generateItems(input);
  const combinations = getValidCombinations(items, length);
  const conn = await mysql.createConnection(dbConfig);
  await conn.beginTransaction();
  
  try {
    const itemMap = {};
    for (const item of items) {
      const [result] = await conn.execute(
        'INSERT INTO items (name) VALUES (?)',
        [item]
      );
      itemMap[item] = result.insertId;
    }

    const comboIds = [];
    for (const combo of combinations) {
      const [comboResult] = await conn.execute(
        'INSERT INTO combinations () VALUES ()'
      );
      const comboId = comboResult.insertId;
      comboIds.push(comboId);
      for (const item of combo) {
        await conn.execute(
          'INSERT INTO combination_items (combination_id, item_id) VALUES (?, ?)',
          [comboId, itemMap[item]]
        );
      }
    }

    const [respResult] = await conn.execute(
      'INSERT INTO responses (combination_ids) VALUES (?)',
      [JSON.stringify(comboIds)]
    );
    await conn.commit();
    res.json({
      id: respResult.insertId,
      combination: combinations
    });
  } catch (err) {
    await conn.rollback();
    res.status(500).json({ error: 'Internal Server Error', details: err.message });
  } finally {
    await conn.end();
  }
});
  
  // Start server
app.listen(3000, () => {
  console.log('Server is running on port 3000');
});
