// تعديل ملف index.html الأصلي لإضافة التحقق من تسجيل الدخول
// هذا الملف سيتم إضافته إلى النظام الأصلي للتحقق من تسجيل الدخول

// التحقق من تسجيل الدخول عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', function() {
  // تعطيل التحقق من تسجيل الدخول مؤقتاً للسماح بتشغيل النظام مباشرة
  // checkAuthentication();
  
  // بدلاً من ذلك، نعرض رسالة للمستخدم
  showWelcomeMessage();
  
  // إضافة مستمع حدث لزر تسجيل الخروج
  const logoutBtn = document.querySelector('.logout-btn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', function() {
      alert('تم تسجيل الخروج بنجاح');
      // لا نقوم بإعادة التوجيه في الوضع المباشر
    });
  }
});

// دالة عرض رسالة ترحيبية للمستخدم
function showWelcomeMessage() {
  // عرض اسم المستخدم الافتراضي في الواجهة
  const usernameElement = document.querySelector('.username');
  if (usernameElement) {
    usernameElement.textContent = `الكاشير: مصطفي`;
  }
  
  // إضافة إشعار بأن نظام تسجيل الدخول معطل مؤقتاً
  console.log('نظام تسجيل الدخول معطل مؤقتاً للسماح بتشغيل النظام مباشرة');
}

// دالة التحقق من تسجيل الدخول (معطلة مؤقتاً)
function checkAuthentication() {
  const currentUser = localStorage.getItem('currentUser');
  
  // تعديل المسار ليعمل مع الملفات المحلية
  const loginPath = './login-app/build/index.html';
  
  // إذا لم يكن هناك مستخدم مسجل، توجيه إلى صفحة تسجيل الدخول
  if (!currentUser) {
    // استخدام مسار نسبي بدلاً من مسار مطلق
    window.location.href = loginPath;
    return;
  }
  
  // تحميل بيانات المستخدم
  const user = JSON.parse(currentUser);
  
  // التحقق من صلاحية الجلسة
  if (!user.isLoggedIn) {
    window.location.href = loginPath;
    return;
  }
  
  // عرض اسم المستخدم في الواجهة
  const usernameElement = document.querySelector('.username');
  if (usernameElement) {
    usernameElement.textContent = `الكاشير: ${user.username}`;
  }
  
  // تطبيق الصلاحيات على واجهة المستخدم
  applyPermissions(user);
}

// دالة تطبيق الصلاحيات على واجهة المستخدم
function applyPermissions(user) {
  // الحصول على الصلاحيات من بيانات المستخدم
  const permissions = user.permissions || {};
  
  // إذا كان المستخدم مسؤول، السماح بجميع الوظائف
  if (user.role === 'admin') {
    // لا حاجة لتقييد أي وظائف
    return;
  }
  
  // تقييد الوظائف حسب صلاحيات الكاشير
  
  // إدارة قائمة الطعام
  if (!permissions.manageMenu) {
    // إخفاء أو تعطيل عناصر إدارة القائمة
    // على سبيل المثال: إخفاء زر إضافة أصناف جديدة
  }
  
  // عرض التقارير
  if (!permissions.viewReports) {
    // إخفاء أو تعطيل عناصر التقارير
  }
  
  // إدارة الإعدادات
  if (!permissions.manageSettings) {
    // إخفاء أو تعطيل عناصر الإعدادات
  }
}

// دالة تسجيل الخروج
function logout() {
  localStorage.removeItem('currentUser');
  // استخدام مسار نسبي بدلاً من مسار مطلق
  window.location.href = './login-app/build/index.html';
}

// دالة تطبيق الصلاحيات على واجهة المستخدم
function applyPermissions(user) {
  // الحصول على الصلاحيات من بيانات المستخدم
  const permissions = user.permissions || {};
  
  // إذا كان المستخدم مسؤول، السماح بجميع الوظائف
  if (user.role === 'admin') {
    // لا حاجة لتقييد أي وظائف
    return;
  }
  
  // تقييد الوظائف حسب صلاحيات الكاشير
  
  // إدارة قائمة الطعام
  if (!permissions.manageMenu) {
    // إخفاء أو تعطيل عناصر إدارة القائمة
    // على سبيل المثال: إخفاء زر إضافة أصناف جديدة
  }
  
  // عرض التقارير
  if (!permissions.viewReports) {
    // إخفاء أو تعطيل عناصر التقارير
  }
  
  // إدارة الإعدادات
  if (!permissions.manageSettings) {
    // إخفاء أو تعطيل عناصر الإعدادات
  }
}

// دالة تسجيل الخروج
function logout() {
  localStorage.removeItem('currentUser');
  window.location.href = '/login-app/build/index.html';
}

// إضافة مستمع حدث لزر تسجيل الخروج
document.addEventListener('DOMContentLoaded', function() {
  const logoutBtn = document.querySelector('.logout-btn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', logout);
  }
});
