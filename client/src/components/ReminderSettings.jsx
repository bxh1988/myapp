import React, { useState, useEffect } from 'react';
import { sendCheckInReminder, configureReminder, getReminderConfig, setReminderEnabled } from '../services/emailService';
import './ReminderSettings.css';

const ReminderSettings = ({ user }) => {
  const [config, setConfig] = useState(null);
  const [reminderTime, setReminderTime] = useState('09:00');
  const [enabled, setEnabled] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  useEffect(() => {
    loadConfig();
  }, []);

  const loadConfig = () => {
    const savedConfig = getReminderConfig();
    if (savedConfig) {
      setConfig(savedConfig);
      setReminderTime(savedConfig.time || '09:00');
      setEnabled(savedConfig.enabled || false);
    }
  };

  const handleSave = async () => {
    setLoading(true);
    setMessage({ type: '', text: '' });

    try {
      await configureReminder({
        userEmail: user.email,
        reminderTime
      });

      await setReminderEnabled(enabled);

      const result = await configureReminder({
        userEmail: user.email,
        reminderTime
      });

      if (result.success) {
        setConfig({
          email: user.email,
          time: reminderTime,
          enabled,
          lastSent: null
        });
        setMessage({ type: 'success', text: '提醒设置已保存！' });
        setTimeout(() => setMessage({ type: '', text: '' }), 3000);
      } else {
        setMessage({ type: 'error', text: '保存失败，请检查邮箱配置' });
      }
    } catch (error) {
      setMessage({ type: 'error', text: '保存失败，请检查邮箱配置' });
    } finally {
      setLoading(false);
    }
  };

  const handleTest = async () => {
    setLoading(true);
    setMessage({ type: '', text: '' });

    try {
      const todayHabits = [
        { name: '每天读书30分钟', isTodayCompleted: false },
        { name: '晨跑5公里', isTodayCompleted: false },
        { name: '学习英语', isTodayCompleted: false }
      ];

      const result = await sendCheckInReminder({
        userEmail: user.email,
        userName: user.name,
        todayHabits,
        completed: 0,
        total: todayHabits.length
      });

      if (result.success) {
        setMessage({ type: 'success', text: '测试邮件已发送！请检查您的收件箱' });
        setTimeout(() => setMessage({ type: '', text: '' }), 3000);
      } else {
        setMessage({ type: 'error', text: '发送失败：' + result.error });
      }
    } catch (error) {
      setMessage({ type: 'error', text: '发送失败，请检查邮箱配置' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="reminder-settings">
      <h2>📧 邮件提醒设置</h2>

      <div className="settings-card">
        <div className="setting-item">
          <label>启用提醒</label>
          <div className="toggle-switch">
            <button
              type="button"
              className={`toggle ${enabled ? 'active' : ''}`}
              onClick={() => setEnabled(!enabled)}
            >
              <span className="toggle-knob" />
            </button>
            <span className="toggle-label">{enabled ? '已启用' : '已禁用'}</span>
          </div>
        </div>

        <div className="setting-item">
          <label>提醒时间</label>
          <input
            type="time"
            value={reminderTime}
            onChange={(e) => setReminderTime(e.target.value)}
            disabled={!enabled}
          />
        </div>

        {config && (
          <div className="setting-item">
            <label>收件人邮箱</label>
            <input
              type="email"
              value={config.email}
              disabled
              readOnly
            />
          </div>
        )}

        {message.text && (
          <div className={`message ${message.type}`}>
            {message.text}
          </div>
        )}
      </div>

      <div className="settings-actions">
        <button
          type="button"
          className="btn-primary"
          onClick={handleTest}
          disabled={loading || !enabled}
        >
          {loading ? '发送中...' : '发送测试邮件'}
        </button>
        <button
          type="button"
          className="btn-secondary"
          onClick={handleSave}
          disabled={loading}
        >
          {loading ? '保存中...' : '保存设置'}
        </button>
      </div>

      <div className="settings-info">
        <h3>📝 使用说明</h3>
        <ul>
          <li>启用提醒后，系统会在指定时间发送打卡提醒邮件</li>
          <li>请先配置 Gmail 或其他邮箱服务（需要应用专用密码）</li>
          <li>测试邮件可以验证邮件配置是否正确</li>
          <li>提醒设置保存后，定时任务将自动启动</li>
        </ul>
      </div>

      <div className="email-config-section">
        <h3>🔌 邮箱配置</h3>
        <p className="config-tip">请在服务器环境变量中设置以下配置：</p>
        <div className="env-config">
          <div className="env-item">
            <code>EMAIL_USER=your-email@gmail.com</code>
          </div>
          <div className="env-item">
            <code>EMAIL_PASS=your-app-password</code>
          </div>
          <div className="env-item">
            <code>EMAIL_FROM=your-email@gmail.com</code>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReminderSettings;
