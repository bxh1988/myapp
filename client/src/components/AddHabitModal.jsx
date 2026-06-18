import React, { useState } from 'react';
import './AddHabitModal.css';

const AddHabitModal = ({ isOpen, onClose, onAdd }) => {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    icon: '📝',
    color: '#667eea'
  });

  const [step, setStep] = useState(1);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleColorSelect = (color) => {
    setFormData({
      ...formData,
      color
    });
  };

  const nextStep = () => {
    if (step === 1) {
      if (!formData.name.trim()) {
        alert('请输入习惯名称');
        return;
      }
      setStep(2);
    } else {
      handleSubmit();
    }
  };

  const prevStep = () => {
    setStep(1);
  };

  const handleSubmit = () => {
    if (!formData.name.trim() || !formData.description.trim()) {
      alert('请填写完整信息');
      return;
    }

    onAdd({
      name: formData.name.trim(),
      description: formData.description.trim(),
      icon: formData.icon,
      color: formData.color,
      checkIns: []
    });

    // Reset form
    setFormData({
      name: '',
      description: '',
      icon: '📝',
      color: '#667eea'
    });
    setStep(1);
  };

  if (!isOpen) return null;

  const colors = [
    '#667eea',
    '#764ba2',
    '#11998e',
    '#38ef7d',
    '#f093fb',
    '#f5576c',
    '#4facfe',
    '#00f2fe',
    '#fa709a',
    '#fee140',
    '#a18cd1',
    '#fbc2eb'
  ];

  const icons = ['📝', '📚', '🏃', '💪', '🎨', '🎵', '🧘', '💡', '✍️', '🌱', '☀️', '🌙'];

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>添加新习惯</h2>
          <button className="close-btn" onClick={onClose}>✕</button>
        </div>

        {step === 1 ? (
          <div className="modal-body">
            <div className="form-group">
              <label htmlFor="name">习惯名称 *</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="例如：每天读书30分钟"
                autoFocus
              />
            </div>

            <div className="form-group">
              <label htmlFor="description">描述 *</label>
              <textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="描述你的习惯..."
                rows={3}
              />
            </div>

            <div className="form-actions">
              <button type="button" className="btn-secondary" onClick={prevStep}>
                上一步
              </button>
              <button type="button" className="btn-primary" onClick={nextStep}>
                下一步
              </button>
            </div>
          </div>
        ) : (
          <div className="modal-body">
            <div className="form-group">
              <label>选择图标</label>
              <div className="icon-selector">
                {icons.map((icon) => (
                  <button
                    key={icon}
                    type="button"
                    className={`icon-btn ${formData.icon === icon ? 'selected' : ''}`}
                    onClick={() => setFormData({ ...formData, icon })}
                  >
                    {icon}
                  </button>
                ))}
              </div>
            </div>

            <div className="form-group">
              <label>选择颜色</label>
              <div className="color-selector">
                {colors.map((color) => (
                  <button
                    key={color}
                    type="button"
                    className={`color-btn ${formData.color === color ? 'selected' : ''}`}
                    style={{ backgroundColor: color }}
                    onClick={() => handleColorSelect(color)}
                    aria-label={`选择颜色 ${color}`}
                  />
                ))}
              </div>
            </div>

            <div className="form-actions">
              <button type="button" className="btn-secondary" onClick={prevStep}>
                上一步
              </button>
              <button type="button" className="btn-primary" onClick={handleSubmit}>
                确认添加
              </button>
            </div>
          </div>
        )}

        <div className="modal-footer">
          <button className="btn-cancel" onClick={onClose}>
            取消
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddHabitModal;
