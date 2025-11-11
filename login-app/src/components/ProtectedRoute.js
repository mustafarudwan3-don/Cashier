import React from 'react';
import { Navigate } from 'react-router-dom';

// مكون للتحقق من الصلاحيات وحماية المسارات
const ProtectedRoute = ({ children, requiredRole }) => {
  // التحقق من وجود مستخدم مسجل
  const userStr = localStorage.getItem('currentUser');
  
  if (!userStr) {
    // إذا لم يكن هناك مستخدم مسجل، توجيه إلى صفحة تسجيل الدخول
    return <Navigate to="/login" />;
  }
  
  const user = JSON.parse(userStr);
  
  // التحقق من صلاحية الجلسة
  if (!user.isLoggedIn) {
    return <Navigate to="/login" />;
  }
  
  // التحقق من الدور المطلوب (إذا تم تحديده)
  if (requiredRole && user.role !== requiredRole) {
    // توجيه المستخدم إلى الصفحة المناسبة لدوره
    return <Navigate to={user.role === 'admin' ? '/admin' : '/cashier'} />;
  }
  
  // إذا كانت جميع الشروط متحققة، عرض المحتوى المطلوب
  return children;
};

export default ProtectedRoute;
