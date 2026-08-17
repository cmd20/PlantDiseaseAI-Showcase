(() => {
  const tabs = [...document.querySelectorAll("[data-auth-tab]")];
  const forms = { login: document.getElementById("loginForm"), register: document.getElementById("registerForm"), forgot: document.getElementById("forgotForm") };
  const title = document.getElementById("authTitle");
  const subtitle = document.getElementById("authSubtitle");
  const copy = {
    ar: { login:["تسجيل الدخول","أدخل بياناتك للوصول إلى مساحة العمل."], register:["إنشاء حساب جديد","أنشئ حسابًا لحفظ فحوصاتك والوصول للوحة التحكم."], forgot:["تحديث كلمة المرور","أدخل البريد المسجل وكلمة المرور الجديدة."] },
    en: { login:["Sign in","Enter your details to access the workspace."], register:["Create account","Create an account to save scans and access the dashboard."], forgot:["Update password","Enter your registered email and a new password."] }
  };
  function show(name) {
    Object.entries(forms).forEach(([key, form]) => form?.classList.toggle("active", key === name));
    tabs.forEach((btn) => btn.classList.toggle("active", btn.dataset.authTab === name));
    const lang = window.getPlantLang?.() || "ar";
    const content = copy[lang][name] || copy[lang].login;
    if (title) title.textContent = content[0];
    if (subtitle) subtitle.textContent = content[1];
  }
  tabs.forEach((btn) => btn.addEventListener("click", () => show(btn.dataset.authTab)));
  document.querySelectorAll(".password-toggle").forEach((btn) => btn.addEventListener("click", () => {
    const input = btn.closest(".password-wrap")?.querySelector("input");
    if (!input) return;
    const reveal = input.type === "password";
    input.type = reveal ? "text" : "password";
    btn.textContent = reveal ? "🙈" : "👁";
  }));
  window.addEventListener("plant:language", () => {
    const active = document.querySelector(".auth-form.active")?.id?.replace("Form", "") || "login";
    show(active);
  });
})();
