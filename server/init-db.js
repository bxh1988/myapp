const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.join(__dirname, 'habits.db');
const db = new sqlite3.Database(dbPath);

const initialHabits = [
  { name: '晨间锻炼', description: '早上7点起床后进行30分钟运动', color: '#FF5733' },
  { name: '阅读时间', description: '每天阅读30分钟书籍', color: '#33FF57' },
  { name: '喝水', description: '每天喝8杯水，保持水分充足', color: '#3357FF' },
  { name: '代码练习', description: '每天写代码至少1小时', color: '#FF33A1' },
  { name: '早睡', description: '晚上11点前睡觉', color: '#33FFF5' }
];

db.serialize(() => {
  // 创建表（如果不存在）
  db.run(`
    CREATE TABLE IF NOT EXISTS habits (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      description TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      color TEXT DEFAULT '#FF5733'
    )
  `);

  // 检查是否已有数据
  db.get('SELECT COUNT(*) as count FROM habits', (err, row) => {
    if (err) {
      console.error('查询失败:', err.message);
      return;
    }

    if (row.count === 0) {
      console.log('初始化测试数据...');
      const stmt = db.prepare(
        'INSERT INTO habits (id, name, description, color) VALUES (?, ?, ?, ?)'
      );

      initialHabits.forEach(habit => {
        const id = generateUUID();
        stmt.run(id, habit.name, habit.description, habit.color);
      });

      stmt.finalize(() => {
        console.log('测试数据初始化完成！');
      });
    } else {
      console.log('数据库已有数据，跳过初始化');
    }
  });
});

function generateUUID() {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
    const r = Math.random() * 16 | 0;
    const v = c === 'x' ? r : (r & 0x3 | 0x8);
    return v.toString(16);
  });
}
