import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/Login.css';

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  // بيانات المستخدمين الافتراضية
  const defaultUsers = [
    { username: 'admin', password: 'admin123', role: 'admin' },
    { username: 'cashier', password: 'cashier123', role: 'cashier' }
  ];

  // التحقق من وجود مستخدمين في التخزين المحلي، وإذا لم يكن موجودًا، استخدم البيانات الافتراضية
  const initializeUsers = () => {
    const storedUsers = localStorage.getItem('users');
    if (!storedUsers) {
      localStorage.setItem('users', JSON.stringify(defaultUsers));
    }
  };

  // استدعاء دالة التهيئة عند تحميل المكون
  React.useEffect(() => {
    initializeUsers();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    // الحصول على بيانات المستخدمين من التخزين المحلي
    const users = JSON.parse(localStorage.getItem('users')) || defaultUsers;
    
    // البحث عن المستخدم
    const user = users.find(u => u.username === username && u.password === password);
    
    if (user) {
      // تخزين معلومات المستخدم في الجلسة
      const userSession = {
        username: user.username,
        role: user.role,
        permissions: user.permissions || getDefaultPermissions(user.role),
        isLoggedIn: true
      };
      
      localStorage.setItem('currentUser', JSON.stringify(userSession));
      
      // توجيه المستخدم إلى الصفحة المناسبة حسب الدور
      if (user.role === 'admin') {
        navigate('/admin');
      } else {
        navigate('/cashier');
      }
    } else {
      setError('اسم المستخدم أو كلمة المرور غير صحيحة');
    }
  };

  // الحصول على الصلاحيات الافتراضية حسب الدور
  const getDefaultPermissions = (role) => {
    if (role === 'admin') {
      return {
        manageMenu: true,
        manageUsers: true,
        viewReports: true,
        processOrders: true,
        manageSettings: true
      };
    } else {
      return {
        manageMenu: false,
        manageUsers: false,
        viewReports: false,
        processOrders: true,
        manageSettings: false
      };
    }
  };

  return (
    <div className="login-container">
      <div className="login-form-container">
        <h2>تسجيل الدخول إلى نظام كاشير المطعم</h2>
        <form onSubmit={handleSubmit} className="login-form">
          <div className="form-group">
            <label htmlFor="username">اسم المستخدم</label>
            <input
              type="text"
              id="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              placeholder="أدخل اسم المستخدم"
            />
          </div>
          <div className="form-group">
            <label htmlFor="password">كلمة المرور</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              placeholder="أدخل كلمة المرور"
            />
          </div>
          {error && <div className="error-message">{error}</div>}
          <button type="submit" className="login-button">تسجيل الدخول</button>
        </form>
        <div className="login-info">
          <p>للدخول كمسؤول: admin / admin123</p>
          <p>للدخول ككاشير: cashier / cashier123</p>
        </div>
      </div>
    </div>
  );
};

export default Login;
