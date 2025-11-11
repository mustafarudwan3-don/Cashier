import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/Admin.css';

const Admin = () => {
  const navigate = useNavigate();
  const [currentUser, setCurrentUser] = useState(null);
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [permissions, setPermissions] = useState({
    manageMenu: false,
    manageUsers: false,
    viewReports: false,
    processOrders: false,
    manageSettings: false
  });

  useEffect(() => {
    // التحقق من تسجيل الدخول والصلاحيات
    const userStr = localStorage.getItem('currentUser');
    if (!userStr) {
      navigate('/login');
      return;
    }

    const user = JSON.parse(userStr);
    if (user.role !== 'admin') {
      navigate('/cashier');
      return;
    }

    setCurrentUser(user);

    // جلب قائمة المستخدمين
    const usersStr = localStorage.getItem('users');
    if (usersStr) {
      const allUsers = JSON.parse(usersStr);
      // استبعاد المستخدم الحالي من القائمة
      setUsers(allUsers.filter(u => u.username !== user.username));
    }
  }, [navigate]);

  const handleUserSelect = (user) => {
    setSelectedUser(user);
    // تحميل صلاحيات المستخدم المحددة أو الصلاحيات الافتراضية
    setPermissions(user.permissions || getDefaultPermissions(user.role));
  };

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

  const handlePermissionChange = (permission) => {
    setPermissions({
      ...permissions,
      [permission]: !permissions[permission]
    });
  };

  const savePermissions = () => {
    if (!selectedUser) return;

    // تحديث صلاحيات المستخدم المحدد
    const updatedUsers = users.map(user => {
      if (user.username === selectedUser.username) {
        return {
          ...user,
          permissions: permissions
        };
      }
      return user;
    });

    // تحديث قائمة المستخدمين في التخزين المحلي
    const allUsers = [
      ...updatedUsers,
      // إضافة المستخدم الحالي (المسؤول) إلى القائمة
      JSON.parse(localStorage.getItem('users')).find(u => u.username === currentUser.username)
    ];

    localStorage.setItem('users', JSON.stringify(allUsers));
    setUsers(updatedUsers);
    alert('تم حفظ الصلاحيات بنجاح');
  };

  const handleLogout = () => {
    localStorage.removeItem('currentUser');
    navigate('/login');
  };

  const goToMainSystem = () => {
    // الانتقال إلى النظام الرئيسي
    window.location.href = '/index.html';
  };

  if (!currentUser) {
    return <div className="loading">جاري التحميل...</div>;
  }

  return (
    <div className="admin-container">
      <header className="admin-header">
        <h1>لوحة تحكم المسؤول</h1>
        <div className="user-controls">
          <span>مرحباً، {currentUser.username}</span>
          <button onClick={handleLogout} className="logout-btn">تسجيل الخروج</button>
        </div>
      </header>

      <div className="admin-content">
        <div className="sidebar">
          <h3>المستخدمون</h3>
          <ul className="users-list">
            {users.map(user => (
              <li 
                key={user.username} 
                className={selectedUser && selectedUser.username === user.username ? 'active' : ''}
                onClick={() => handleUserSelect(user)}
              >
                {user.username} ({user.role === 'admin' ? 'مسؤول' : 'كاشير'})
              </li>
            ))}
          </ul>
        </div>

        <div className="main-content">
          {selectedUser ? (
            <div className="permissions-section">
              <h2>إدارة صلاحيات {selectedUser.username}</h2>
              
              <div className="permissions-list">
                <div className="permission-item">
                  <label>
                    <input 
                      type="checkbox" 
                      checked={permissions.manageMenu} 
                      onChange={() => handlePermissionChange('manageMenu')}
                    />
                    إدارة قائمة الطعام
                  </label>
                </div>
                
                <div className="permission-item">
                  <label>
                    <input 
                      type="checkbox" 
                      checked={permissions.manageUsers} 
                      onChange={() => handlePermissionChange('manageUsers')}
                    />
                    إدارة المستخدمين
                  </label>
                </div>
                
                <div className="permission-item">
                  <label>
                    <input 
                      type="checkbox" 
                      checked={permissions.viewReports} 
                      onChange={() => handlePermissionChange('viewReports')}
                    />
                    عرض التقارير
                  </label>
                </div>
                
                <div className="permission-item">
                  <label>
                    <input 
                      type="checkbox" 
                      checked={permissions.processOrders} 
                      onChange={() => handlePermissionChange('processOrders')}
                    />
                    معالجة الطلبات
                  </label>
                </div>
                
                <div className="permission-item">
                  <label>
                    <input 
                      type="checkbox" 
                      checked={permissions.manageSettings} 
                      onChange={() => handlePermissionChange('manageSettings')}
                    />
                    إدارة الإعدادات
                  </label>
                </div>
              </div>
              
              <button onClick={savePermissions} className="save-btn">حفظ الصلاحيات</button>
            </div>
          ) : (
            <div className="no-selection">
              <p>الرجاء اختيار مستخدم من القائمة لإدارة صلاحياته</p>
            </div>
          )}
        </div>
      </div>

      <div className="system-access">
        <button onClick={goToMainSystem} className="system-btn">الدخول إلى نظام الكاشير</button>
      </div>
    </div>
  );
};

export default Admin;
