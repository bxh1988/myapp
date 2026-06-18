import { sendCheckInReminder } from './emailService';
import { getTodayCheckIns, getHabits } from './habitService';

/**
 * 检查并发送提醒邮件
 */
export const checkAndSendReminder = async () => {
  try {
    const config = JSON.parse(localStorage.getItem('reminderConfig'));

    if (!config || !config.enabled) {
      return { success: false, message: '提醒功能未启用' };
    }

    const now = new Date();
    const [hours, minutes] = config.time.split(':');
    const reminderTime = new Date();
    reminderTime.setHours(parseInt(hours), parseInt(minutes), 0, 0);

    // 检查是否到达提醒时间
    if (now < reminderTime) {
      return { success: false, message: '尚未到提醒时间' };
    }

    // 检查是否今天已经发送过提醒
    const today = new Date().toISOString().split('T')[0];
    if (config.lastSent === today) {
      return { success: false, message: '今日提醒已发送' };
    }

    // 获取今日习惯
    const todayHabits = getTodayCheckIns().map((habit) => ({
      name: habit.name,
      isTodayCompleted: habit.isTodayCompleted || false
    }));

    // 发送提醒邮件
    const completedCount = todayHabits.filter((h) => h.isTodayCompleted).length;
    const result = await sendCheckInReminder({
      userEmail: config.email,
      userName: '用户', // 可以从用户信息获取
      todayHabits,
      completed: completedCount,
      total: todayHabits.length
    });

    if (result.success) {
      // 更新最后发送时间
      config.lastSent = today;
      localStorage.setItem('reminderConfig', JSON.stringify(config));
      return { success: true, message: '提醒邮件已发送' };
    }

    return result;
  } catch (error) {
    console.error('发送提醒失败:', error);
    return { success: false, message: '发送失败: ' + error.message };
  }
};

/**
 * 设置定时提醒（前端模拟）
 * 注意：实际应用中需要后端服务支持真正的定时任务
 */
export const setReminderSchedule = (callback) => {
  if (typeof callback !== 'function') {
    console.error('callback 必须是函数');
    return;
  }

  // 获取提醒配置
  const config = JSON.parse(localStorage.getItem('reminderConfig'));

  if (!config || !config.enabled) {
    return;
  }

  // 计算到下次提醒的间隔
  const now = new Date();
  const [hours, minutes] = config.time.split(':');
  const reminderTime = new Date();
  reminderTime.setHours(parseInt(hours), parseInt(minutes), 0, 0);

  // 如果时间已过，设置为明天
  if (now >= reminderTime) {
    reminderTime.setDate(reminderTime.getDate() + 1);
  }

  const intervalMs = reminderTime - now;
  const intervalSecs = Math.floor(intervalMs / 1000);

  // 设置定时器
  const timer = setTimeout(() => {
    callback();
    setReminderSchedule(callback); // 递归设置定时器
  }, intervalSecs * 1000);

  return timer;
};

/**
 * 启动提醒服务
 */
export const startReminderService = () => {
  console.log('启动提醒服务...');

  const config = JSON.parse(localStorage.getItem('reminderConfig'));

  if (!config || !config.enabled) {
    console.log('提醒功能未启用');
    return null;
  }

  // 启动定时器
  const timer = setReminderSchedule(async () => {
    console.log('触发提醒...');
    await checkAndSendReminder();
  });

  return timer;
};

/**
 * 停止提醒服务
 */
export const stopReminderService = () => {
  console.log('停止提醒服务');
  // 这里需要保存定时器ID，并在实际应用中清除它
};
