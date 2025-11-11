import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/Cashier.css';

const Cashier = () => {
  const navigate = useNavigate();
  const [currentUser, setCurrentUser] = useState(null);
  const [permissions, setPermissions] = useState(null);

  useEffect(() => {
    // التحقق من تسجيل الدخول والصلاحيات
    const userStr = localStorage.getItem('currentUser');
    if (!userStr) {
      navigate('/login');
      return;
    }

    const user = JSON.parse(userStr);
    setCurrentUser(user);

    // جلب صلاحيات المستخدم
    const usersStr = localStorage.getItem('users');
    if (usersStr) {
      const allUsers = JSON.parse(usersStr);
      const currentUserData = allUsers.find(u => u.username === user.username);
      if (currentUserData && currentUserData.permissions) {
        setPermissions(currentUserData.permissions);
      } else {
        // صلاحيات افتراضية للكاشير
        setPermissions({
          manageMenu: false,
          manageUsers: false,
          viewReports: false,
          processOrders: true,
          manageSettings: false
        });
      }
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('currentUser');
    navigate('/login');
  };

  const goToMainSystem = () => {
    // الانتقال إلى النظام الرئيسي
    window.location.href = '/index.html';
  };

  if (!currentUser || !permissions) {
    return <div className="loading">جاري التحميل...</div>;
  }

  return (
    <div className="cashier-container">
      <header className="cashier-header">
        <h1>واجهة الكاشير</h1>
        <div className="user-controls">
          <span>مرحباً، {currentUser.username}</span>
          <button onClick={handleLogout} className="logout-btn">تسجيل الخروج</button>
        </div>
      </header>

      <div className="cashier-content">
        <div className="permissions-summary">
          <h2>الصلاحيات المتاحة</h2>
          <ul className="permissions-list">
            {permissions.processOrders && (
              <li className="available">معالجة الطلبات</li>
            )}
            {permissions.manageMenu && (
              <li className="available">إدارة قائمة الطعام</li>
            )}
            {permissions.viewReports && (
              <li className="available">عرض التقارير</li>
            )}
            {permissions.manageSettings && (
              <li className="available">إدارة الإعدادات</li>
            )}
            {permissions.manageUsers && (
              <li className="available">إدارة المستخدمين</li>
            )}
            {!permissions.manageMenu && (
              <li className="unavailable">إدارة قائمة الطعام (غير متاح)</li>
            )}
            {!permissions.manageUsers && (
              <li className="unavailable">إدارة المستخدمين (غير متاح)</li>
            )}
            {!permissions.viewReports && (
              <li className="unavailable">عرض التقارير (غير متاح)</li>
            )}
            {!permissions.processOrders && (
              <li className="unavailable">معالجة الطلبات (غير متاح)</li>
            )}
            {!permissions.manageSettings && (
              <li className="unavailable">إدارة الإعدادات (غير متاح)</li>
            )}
          </ul>
        </div>

        <div className="system-access">
          <p>يمكنك الآن الدخول إلى نظام الكاشير والبدء في استخدام الوظائف المتاحة لك.</p>
          <button onClick={goToMainSystem} className="system-btn">الدخول إلى نظام الكاشير</button>
        </div>
      </div>
    </div>
  );
};

export default Cashier;
