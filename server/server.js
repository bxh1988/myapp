const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const app = express();
const PORT = 3001;

// 中间件
app.use(express.json());
app.use(express.static(path.join(__dirname, '../client')));

// 数据库连接
const db = new sqlite3.Database('./habits.db', (err) => {
  if (err) {
    console.error('数据库连接失败:', err.message);
  } else {
    console.log('已连接到 SQLite 数据库');
    initDatabase();
  }
});

// 初始化数据库表
function initDatabase() {
  const createHabitsTable = `
    CREATE TABLE IF NOT EXISTS habits (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      description TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      color TEXT DEFAULT '#FF5733'
    )
  `;

  const createCheckInsTable = `
    CREATE TABLE IF NOT EXISTS check_ins (
      id TEXT PRIMARY KEY,
      habit_id TEXT NOT NULL,
      check_in_date DATE NOT NULL,
      completed BOOLEAN DEFAULT 1,
      FOREIGN KEY (habit_id) REFERENCES habits(id)
    )
  `;

  db.run(createHabitsTable, (err) => {
    if (err) console.error('创建habits表失败:', err.message);
  });

  db.run(createCheckInsTable, (err) => {
    if (err) console.error('创建check_ins表失败:', err.message);
  });
}

// 获取所有习惯
app.get('/api/habits', (req, res) => {
  db.all('SELECT * FROM habits ORDER BY created_at DESC', [], (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json(rows);
  });
});

// 添加新习惯
app.post('/api/habits', (req, res) => {
  const { name, description, color } = req.body;
  const id = generateUUID();

  db.run(
    'INSERT INTO habits (id, name, description, color) VALUES (?, ?, ?, ?)',
    [id, name, description, color],
    function(err) {
      if (err) {
        res.status(500).json({ error: err.message });
        return;
      }
      res.json({ id, name, description, color, created_at: new Date().toISOString() });
    }
  );
});

// 删除习惯
app.delete('/api/habits/:id', (req, res) => {
  const { id } = req.params;
  db.run('DELETE FROM habits WHERE id = ?', id, function(err) {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json({ message: '删除成功' });
  });
});

// 获取历史记录
app.get('/api/habits/history', (req, res) => {
  const { habitId, startDate, endDate } = req.query;

  let sql = `
    SELECT ci.*, h.name as habit_name
    FROM check_ins ci
    JOIN habits h ON ci.habit_id = h.id
  `;
  const params = [];

  if (habitId) {
    sql += ' WHERE ci.habit_id = ?';
    params.push(habitId);
  }

  if (startDate) {
    sql += params.length ? ' AND ci.check_in_date >= ?' : ' WHERE ci.check_in_date >= ?';
    params.push(startDate);
  }

  if (endDate) {
    sql += params.length ? ' AND ci.check_in_date <= ?' : ' WHERE ci.check_in_date <= ?';
    params.push(endDate);
  }

  sql += ' ORDER BY ci.check_in_date DESC';

  db.all(sql, params, (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json(rows);
  });
});

// 打卡
app.post('/api/habits/check-in', (req, res) => {
  const { habitId, date } = req.body;
  const id = generateUUID();

  db.run(
    'INSERT INTO check_ins (id, habit_id, check_in_date, completed) VALUES (?, ?, ?, ?)',
    [id, habitId, date, 1],
    function(err) {
      if (err) {
        res.status(500).json({ error: err.message });
        return;
      }
      res.json({ message: '打卡成功', id, habitId, date });
    }
  );
});

// 获取统计数据
app.get('/api/habits/stats', (req, res) => {
  const { habitId, startDate, endDate } = req.query;

  let sql = `
    SELECT
      h.id,
      h.name,
      COUNT(CASE WHEN ci.completed = 1 THEN 1 END) as completed_count,
      COUNT(*) as total_count
    FROM habits h
    LEFT JOIN check_ins ci ON h.id = ci.habit_id
  `;
  const params = [];

  if (habitId) {
    sql += ' WHERE h.id = ?';
    params.push(habitId);
  }

  sql += ' GROUP BY h.id ORDER BY h.created_at DESC';

  db.all(sql, params, (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json(rows);
  });
});

// 生成UUID
function generateUUID() {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
    const r = Math.random() * 16 | 0;
    const v = c === 'x' ? r : (r & 0x3 | 0x8);
    return v.toString(16);
  });
}

// 启动服务器
app.listen(PORT, () => {
  console.log(`后端服务器运行在 http://localhost:${PORT}`);
});

module.exports = { app, db };
