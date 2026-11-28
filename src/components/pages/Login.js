/* ==========================================================================
   IT Hero — Student Login Page
   ========================================================================== */

window.ITHeroPages = window.ITHeroPages || {};

(function () {
  const h = React.createElement;
  const { useState } = React;
  const { cx, btnPrimary, btnGhost, inputCls, useApp } = window.ITHeroUtils;
  const { Icon } = window.ITHeroIcons;
  const { Page, PageHeader, BrandLogo } = window.ITHeroCommon;

  function Login() {
    const { mobile, login, go, profile } = useApp();
    const [email, setEmail] = useState(profile.email || "");
    const [password, setPassword] = useState("");
    const [err, setErr] = useState("");

    function handleSubmit(e) {
      if (e) e.preventDefault();
      const em = email.trim();
      if (!em) {
        setErr("กรุณากรอกอีเมลนักศึกษา KMUTT (เช่น name@mail.kmutt.ac.th)");
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)) {
        setErr("รูปแบบอีเมลไม่ถูกต้อง กรุณาตรวจสอบอีกครั้ง");
        return;
      }
      if (!password.trim()) {
        setErr("กรุณากรอกรหัสผ่านเพื่อเข้าสู่ระบบ");
        return;
      }
      login(em);
    }

    function handleDemoLogin() {
      login(null);
    }

    return h(
      Page,
      null,
      h(PageHeader, {
        title: "เข้าสู่ระบบ IT Hero",
        sub: "บัญชีนักศึกษา IT KMUTT"
      }),
      h(
        "div",
        { className: "mx-auto max-w-[920px]" },
        h(
          "div",
          {
            className: cx(
              "anim-fade-up grid overflow-hidden rounded-2xl border border-line bg-white shadow-sm",
              mobile ? "grid-cols-1" : "grid-cols-[1fr_1.15fr]"
            )
          },
          /* Left Brand / Info Panel */
          h(
            "div",
            {
              className: cx(
                "relative flex flex-col justify-between gap-6 overflow-hidden bg-gradient-to-br from-navy via-steel to-navy text-white",
                mobile ? "p-6" : "p-9"
              )
            },
            h("div", {
              "aria-hidden": "true",
              className: "pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-ocean/25 blur-3xl"
            }),
            h(
              "div",
              { className: "relative z-10 flex flex-col gap-4" },
              h("div", { className: "flex items-center gap-3" },
                h(BrandLogo, { size: 42, variant: "nav" }),
                h(
                  "div",
                  null,
                  h("p", { className: "text-[20px] font-bold tracking-tight" }, "IT Hero"),
                  h("p", { className: "text-[12px] text-mint/85" }, "KMUTT · B.Sc. Information Technology")
                )
              ),
              h("h2", { className: "mt-2 text-[22px] font-bold leading-snug" }, "เข้าสู่ระบบเพื่อร่วมพูดคุยและเก็บคลังความรู้ของตัวเอง"),
              h(
                "p",
                { className: "text-[14px] leading-relaxed text-white/80" },
                "ดูแผนการเรียนและอ่านเนื้อหารายวิชาได้ทันทีโดยไม่ต้องล็อกอิน แต่เมื่อเข้าสู่ระบบแล้วจะใช้งานฟีเจอร์เหล่านี้ได้ครบ:"
              ),
              h(
                "ul",
                { className: "mt-1 flex flex-col gap-2.5 text-[14px] text-mint/95" },
                [
                  "ตั้งกระทู้ถาม-ตอบ กดถูกใจ และคอมเมนต์ใน Community",
                  "บันทึกกระทู้สำคัญไว้ดูย้อนหลังในแท็บที่บันทึกไว้",
                  "อัปโหลดแชร์ชีทสรุป และเก็บชีทเข้าโฟลเดอร์แยกตามรหัสวิชา"
                ].map(function (item) {
                  return h(
                    "li",
                    { key: item, className: "flex items-start gap-2.5" },
                    h(
                      "span",
                      { className: "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-mint/20 text-mint" },
                      h(Icon, { n: "check", size: 13 })
                    ),
                    h("span", null, item)
                  );
                })
              )
            ),
            h(
              "button",
              {
                type: "button",
                onClick: function () {
                  go("home");
                },
                className: "btn-press relative z-10 inline-flex min-h-[40px] w-fit items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-4 text-[13px] font-medium text-white hover:bg-white/20"
              },
              h(Icon, { n: "arrowLeft", size: 15 }),
              "กลับหน้าหลัก"
            )
          ),

          /* Right Login Form */
          h(
            "form",
            {
              onSubmit: handleSubmit,
              className: cx("flex flex-col justify-center gap-5", mobile ? "p-6" : "p-9")
            },
            h(
              "div",
              null,
              h("h2", { className: "t-h3 text-navy" }, "ลงชื่อเข้าใช้งาน"),
              h("p", { className: "mt-1 text-[14px] text-muted" }, "ใช้อีเมลนักศึกษา KMUTT หรือทดลองใช้งานด้วยบัญชีตัวอย่าง")
            ),

            err &&
              h(
                "p",
                {
                  role: "alert",
                  className: "rounded-xl bg-danger/10 px-4 py-2.5 text-[14px] font-medium text-danger"
                },
                err
              ),

            h(
              "div",
              { className: "flex flex-col gap-1.5" },
              h("label", { htmlFor: "login-email", className: "text-[13px] font-semibold text-muted" }, "KMUTT Email"),
              h("input", {
                id: "login-email",
                type: "email",
                value: email,
                onChange: function (e) {
                  setEmail(e.target.value);
                  setErr("");
                },
                placeholder: "เช่น nina.suwan@mail.kmutt.ac.th",
                className: inputCls
              })
            ),

            h(
              "div",
              { className: "flex flex-col gap-1.5" },
              h("label", { htmlFor: "login-pass", className: "text-[13px] font-semibold text-muted" }, "Password"),
              h("input", {
                id: "login-pass",
                type: "password",
                value: password,
                onChange: function (e) {
                  setPassword(e.target.value);
                  setErr("");
                },
                placeholder: "กรอกรหัสผ่าน (จำลอง)",
                className: inputCls
              })
            ),

            h(
              "button",
              {
                type: "submit",
                className: "btn-press cta-sheen flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-brandOrange px-5 text-[15px] font-semibold text-white shadow-sm hover:opacity-95 hover:shadow-md"
              },
              h(Icon, { n: "login", size: 18 }),
              "เข้าสู่ระบบ"
            ),

            h(
              "div",
              { className: "relative my-1 flex items-center justify-center" },
              h("div", { className: "h-px w-full bg-line" }),
              h("span", { className: "bg-white px-3 text-[12px] font-medium text-muted shrink-0" }, "หรือสำหรับทดลองใช้งาน / พรีเซนต์")
            ),

            h(
              "button",
              {
                type: "button",
                onClick: handleDemoLogin,
                className: cx(btnGhost, "w-full !justify-center border-ocean/50 text-steel hover:bg-mint/40")
              },
              h(Icon, { n: "shield", size: 18, className: "text-ocean" }),
              "เข้าสู่ระบบด่วนด้วยบัญชีตัวอย่าง (Nina S. · IT#30)"
            )
          )
        )
      )
    );
  }

  window.ITHeroPages.Login = Login;
})();
