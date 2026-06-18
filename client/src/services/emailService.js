import nodemailer from 'nodemailer';

// 邮件配置（需要用户自定义）
const emailConfig = {
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER || '',
    pass: process.env.EMAIL_PASS || ''
  }
};

// 创建邮件传输器
const transporter = nodemailer.createTransport(emailConfig);

/**
 * 发送邮件提醒
 * @param {Object} options - 邮件选项
 * @param {string} options.to - 收件人邮箱
 * @param {string} options.subject - 邮件主题
 * @param {string} options.text - 邮件正文（纯文本）
 * @param {string} options.html - 邮件正文（HTML）
 */
export const sendEmail = async (options) => {
  try {
    const mailOptions = {
      from: process.env.EMAIL_FROM || emailConfig.auth.user,
      to: options.to,
      subject: options.subject,
      text: options.text,
      html: options.html
    };

    const info = await transporter.sendMail(mailOptions);
    console.log('邮件发送成功:', info.messageId);
    return { success: true, messageId: info.messageId };
  } catch (error) {
    console.error('邮件发送失败:', error);
    return { success: false, error: error.message };
  }
};

/**
 * 发送打卡提醒邮件
 * @param {Object} options - 提醒选项
 * @param {string} options.userEmail - 用户邮箱
 * @param {string} options.userName - 用户名
 * @param {Array} options.todayHabits - 今日习惯列表
 * @param {number} options.completed - 已完成数量
 * @param {number} options.total - 总数量
 */
export const sendCheckInReminder = async (options) => {
  const { userEmail, userName, todayHabits, completed, total } = options;

  const subject = '📅 习惯打卡提醒';
  const progressPercent = Math.round((completed / total) * 100);

  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
      <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); border-radius: 10px; padding: 20px; margin-bottom: 20px; color: white;">
        <h1 style="margin: 0 0 10px 0;">🎯 习惯打卡提醒</h1>
        <p style="margin: 0;">亲爱的 ${userName}，今天是 ${new Date().toLocaleDateString('zh-CN')}，你的习惯打卡情况：</p>
      </div>

      <div style="background: white; border-radius: 10px; padding: 20px; box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);">
        <div style="margin-bottom: 20px;">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px;">
            <span>完成进度</span>
            <span style="font-weight: bold; color: #667eea;">${progressPercent}%</span>
          </div>
          <div style="background: #e0e0e0; border-radius: 5px; overflow: hidden; height: 20px;">
            <div style="background: linear-gradient(90deg, #667eea 0%, #764ba2 100%); width: ${progressPercent}%; height: 100%;"></div>
          </div>
          <div style="text-align: center; margin-top: 10px; color: #666;">
            已完成 ${completed} / ${total}
          </div>
        </div>

        ${todayHabits.length > 0 ? `
          <h3 style="margin: 20px 0 10px 0; color: #333;">今日习惯清单：</h3>
          <ul style="list-style: none; padding: 0; margin: 0;">
            ${todayHabits.map((habit, index) => `
              <li style="display: flex; align-items: center; gap: 10px; padding: 10px 0; border-bottom: 1px solid #f0f0f0;">
                <span style="font-size: 1.2rem;">${habit.isTodayCompleted ? '✅' : '⭐'}</span>
                <span style="${habit.isTodayCompleted ? 'text-decoration: line-through; color: #999;' : ''}">${habit.name}</span>
              </li>
            `).join('')}
          </ul>
        ` : `
          <div style="text-align: center; color: #999; padding: 20px 0;">
            <p>还没有添加习惯，快去添加吧！</p>
          </div>
        `}
      </div>

      <div style="text-align: center; margin-top: 20px; color: #999; font-size: 0.9rem;">
        <p>来自习惯打卡小工具 💪</p>
        <p>如有问题，请直接回复此邮件</p>
      </div>
    </div>
  `;

  const text = `
    🎯 习惯打卡提醒

    亲爱的 ${userName}，今天是 ${new Date().toLocaleDateString('zh-CN')}，你的习惯打卡情况：

    完成进度：${progressPercent}%
    已完成：${completed} / ${total}

    今日习惯清单：
    ${todayHabits.map((habit, index) => `
      ${habit.isTodayCompleted ? '✅' : '⭐'} ${habit.name}
    `).join('\n')}

    来自习惯打卡小工具 💪
  `;

  return sendEmail({
    to: userEmail,
    subject,
    html,
    text
  });
};

/**
 * 发送邮件提醒配置
 * @param {Object} options - 配置选项
 * @param {string} options.userEmail - 用户邮箱
 * @param {string} options.reminderTime - 提醒时间（HH:mm 格式）
 */
export const configureReminder = (options) => {
  const { userEmail, reminderTime } = options;

  // 保存配置到 localStorage
  localStorage.setItem('reminderConfig', JSON.stringify({
    email: userEmail,
    time: reminderTime,
    enabled: true,
    lastSent: null
  }));

  return { success: true, message: '提醒配置已保存' };
};

/**
 * 获取提醒配置
 */
export const getReminderConfig = () => {
  const config = localStorage.getItem('reminderConfig');
  return config ? JSON.parse(config) : null;
};

/**
 * 启用/禁用提醒
 * @param {boolean} enabled - 是否启用
 */
export const setReminderEnabled = (enabled) => {
  const config = getReminderConfig();
  if (config) {
    config.enabled = enabled;
    localStorage.setItem('reminderConfig', JSON.stringify(config));
  }
  return { success: true, enabled };
};
