/* ==========================================================================
   SIT Hero (IT Hero) — Root Application, Router & Viewport Stage Controller
   ========================================================================== */

(function () {
  const h = React.createElement;
  const { useState, useRef, useEffect, useCallback } = React;
  const { cx, btnPrimary, btnGhost, usePersistedState, Ctx } = window.ITHeroUtils;
  const { Icon } = window.ITHeroIcons;
  const { Navbar, Toast, Modal } = window.ITHeroCommon;
  const { Home, UserModal, CourseGuide, Community, Knowledge, Autobot, Login } = window.ITHeroPages;
  const { DEFAULT_PROFILE, SEED_POSTS, SEED_NOTES } = window.ITHeroData;

  const SCREENS = {
    home: Home,
    course: CourseGuide,
    community: Community,
    knowledge: Knowledge,
    autobot: Autobot,
    login: Login
  };

  function Prototype({ mobile }) {
    const [route, setRoute] = useState("home");
    const [returnRoute, setReturnRoute] = useState(null);
    const [root, setRoot] = useState(null);
    const [userOpen, setUserOpen] = useState(false);
    const [authPrompt, setAuthPrompt] = useState(null);

    /* เก็บข้อมูลลง localStorage เพื่อให้แก้ไขโปรไฟล์ ตั้งกระทู้ กดเซฟ หรือสถานะ Login ไม่หายเมื่อรีเฟรช */
    const [isLoggedIn, setIsLoggedIn] = usePersistedState("ithero_auth_v1", false);
    const [profile, setProfile] = usePersistedState("ithero_profile_v3", DEFAULT_PROFILE);
    const [posts, setPosts] = usePersistedState("ithero_posts_v3", SEED_POSTS);
    const [notes, setNotes] = usePersistedState("ithero_notes_v3", SEED_NOTES);

    const [toastMsg, setToastMsg] = useState(null);
    const [scrollPct, setScrollPct] = useState(0);
    const scrollRef = useRef(null);
    const timer = useRef(null);

    function handleScroll(e) {
      const el = e.currentTarget;
      const max = el.scrollHeight - el.clientHeight;
      setScrollPct(max > 0 ? (el.scrollTop / max) * 100 : 0);
    }

    const toast = useCallback(function (m) {
      setToastMsg(m);
      clearTimeout(timer.current);
      timer.current = setTimeout(function () {
        setToastMsg(null);
      }, 2600);
    }, []);

    const go = useCallback(function (r) {
      setRoute(r);
      setUserOpen(false);
      setScrollPct(0);
      if (scrollRef.current) scrollRef.current.scrollTop = 0;
    }, []);

    const openLogin = useCallback(
      function (fromRoute) {
        const back = fromRoute || (route !== "login" ? route : "home");
        setReturnRoute(back);
        setAuthPrompt(null);
        go("login");
      },
      [route, go]
    );

    const login = useCallback(
      function (email) {
        if (email) {
          const uname = email.split("@")[0] || DEFAULT_PROFILE.username;
          setProfile(function (prev) {
            return Object.assign({}, prev, { email: email, username: uname });
          });
        }
        setIsLoggedIn(true);
        setAuthPrompt(null);
        const dest = returnRoute && returnRoute !== "login" ? returnRoute : "home";
        setReturnRoute(null);
        go(dest);
        toast("เข้าสู่ระบบเรียบร้อยแล้ว ยินดีต้อนรับ!");
      },
      [returnRoute, go, setIsLoggedIn, setProfile, toast]
    );

    const logout = useCallback(
      function () {
        setIsLoggedIn(false);
        setUserOpen(false);
        toast("ออกจากระบบเรียบร้อยแล้ว");
      },
      [setIsLoggedIn, toast]
    );

    const requireAuth = useCallback(
      function (reason, actionFn) {
        if (isLoggedIn) {
          if (actionFn) actionFn();
          return true;
        }
        setAuthPrompt({
          reason: reason || "กรุณาเข้าสู่ระบบก่อนใช้งานฟีเจอร์นี้",
          fromRoute: route
        });
        return false;
      },
      [isLoggedIn, route]
    );

    const value = {
      mobile: mobile,
      route: route,
      go: go,
      toast: toast,
      scrollPct: scrollPct,
      root: root,
      isLoggedIn: isLoggedIn,
      login: login,
      logout: logout,
      openLogin: openLogin,
      requireAuth: requireAuth,
      profile: profile,
      setProfile: setProfile,
      posts: posts,
      setPosts: setPosts,
      notes: notes,
      setNotes: setNotes,
      openUser: function () {
        if (!isLoggedIn) {
          openLogin(route);
          return;
        }
        setUserOpen(true);
      }
    };

    const Screen = SCREENS[route] || Home;

    return h(
      Ctx.Provider,
      { value: value },
      h(
        "div",
        {
          ref: setRoot,
          className: cx(
            "relative h-full w-full overflow-hidden bg-canvas font-sans text-[16px] leading-[1.6] text-navy",
            mobile && "m"
          )
        },
        h(
          "div",
          { ref: scrollRef, onScroll: handleScroll, className: "flex h-full flex-col overflow-y-auto scroll-smooth" },
          h(Navbar, null),
          h("main", { className: "flex-1" }, h(Screen, { key: route })),
          h(
            "footer",
            { className: "mt-12 border-t border-line bg-white/80" },
            h(
              "div",
              {
                className: cx(
                  "mx-auto flex max-w-[1320px] flex-wrap items-center justify-between gap-4 text-[13px] text-muted",
                  mobile ? "px-4 py-6" : "px-10 py-6"
                )
              },
              h(
                "div",
                { className: "flex flex-col gap-0.5" },
                h("span", { className: "font-semibold text-navy" }, "IT Hero · คู่มือการเรียน วท.บ. เทคโนโลยีสารสนเทศ (มจธ.)"),
                h("span", null, "อ้างอิงโครงสร้างหลักสูตรปรับปรุง พ.ศ. 2567 · ข้อมูลสำหรับนักศึกษา IT KMUTT")
              ),
              h(
                "div",
                { className: "flex flex-wrap items-center gap-2" },
                h(
                  "button",
                  { type: "button", onClick: function () { go("course"); }, className: "inline-flex min-h-[40px] items-center rounded-lg px-2.5 font-medium hover:bg-ice hover:text-navy transition-colors" },
                  "แผนการเรียน"
                ),
                h(
                  "button",
                  { type: "button", onClick: function () { go("knowledge"); }, className: "inline-flex min-h-[40px] items-center rounded-lg px-2.5 font-medium hover:bg-ice hover:text-navy transition-colors" },
                  "คลังชีทสรุป"
                ),
                h(
                  "a",
                  {
                    href: "https://www.sit.kmutt.ac.th/bsc/bsc-it-2/",
                    target: "_blank",
                    rel: "noreferrer",
                    className: "inline-flex min-h-[40px] items-center rounded-lg px-2.5 font-medium text-steel hover:bg-ice hover:underline transition-colors"
                  },
                  "เว็บไซต์ทางการคณะ IT ↗"
                )
              )
            )
          )
        ),
        userOpen &&
          h(UserModal, {
            onClose: function () {
              setUserOpen(false);
            }
          }),
        authPrompt &&
          h(
            Modal,
            {
              onClose: function () {
                setAuthPrompt(null);
              },
              title: "ยังไม่ได้เข้าสู่ระบบ",
              width: 440
            },
            h(
              "div",
              { className: "flex flex-col items-center gap-4 p-6 text-center" },
              h(
                "span",
                { className: "flex h-14 w-14 items-center justify-center rounded-2xl bg-brandOrangeLight text-brandOrange border border-brandOrangeBorder" },
                h(Icon, { n: "lock", size: 26 })
              ),
              h(
                "div",
                { className: "flex flex-col gap-1.5" },
                h("h2", { className: "t-h3 text-navy" }, "คุณยังไม่ได้เข้าสู่ระบบ"),
                h("p", { className: "text-[15px] text-muted" }, authPrompt.reason)
              ),
              h(
                "div",
                { className: "mt-1 flex w-full flex-col-reverse gap-2.5 sm:flex-row sm:justify-end" },
                h(
                  "button",
                  {
                    type: "button",
                    className: cx(btnGhost, "w-full sm:w-auto"),
                    onClick: function () {
                      setAuthPrompt(null);
                    }
                  },
                  "ไว้ทีหลัง"
                ),
                h(
                  "button",
                  {
                    type: "button",
                    className: "btn-press cta-sheen inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-brandOrange px-5 text-[15px] font-semibold text-white shadow-sm hover:opacity-95 sm:w-auto",
                    onClick: function () {
                      openLogin(authPrompt.fromRoute);
                    }
                  },
                  h(Icon, { n: "login", size: 17 }),
                  "ไปหน้าเข้าสู่ระบบ"
                )
              )
            )
          ),
        toastMsg && h(Toast, { msg: toastMsg })
      )
    );
  }

  function App() {
    const [winW, setWinW] = useState(function () {
      return window.innerWidth;
    });
    const [mode, setMode] = useState("full");
    const [fit, setFit] = useState(true);
    const [avail, setAvail] = useState(1200);
    const stage = useRef(null);

    useEffect(function () {
      document.body.classList.toggle("full-stage", mode === "full");
      return function () {
        document.body.classList.remove("full-stage");
      };
    }, [mode]);

    useEffect(function () {
      function onResize() {
        setWinW(window.innerWidth);
      }
      window.addEventListener("resize", onResize);
      return function () {
        window.removeEventListener("resize", onResize);
      };
    }, []);

    useEffect(function () {
      const el = stage.current;
      if (!el) return void 0;
      function upd() {
        setAvail(el.clientWidth);
      }
      upd();
      if (typeof ResizeObserver === "undefined") {
        window.addEventListener("resize", upd);
        return function () {
          window.removeEventListener("resize", upd);
        };
      }
      const ro = new ResizeObserver(upd);
      ro.observe(el);
      return function () {
        ro.disconnect();
      };
    }, [mode]);

    if (mode === "full") {
      return h(
        "div",
        { className: "h-screen w-full overflow-hidden bg-ice" },
        h(Prototype, { mobile: winW < 768 }),
        h(
          "button",
          {
            type: "button",
            onClick: function () {
              setMode(winW < 700 ? "mobile" : "desktop");
            },
            className: "btn-press fixed bottom-4 right-4 z-40 inline-flex min-h-[40px] items-center gap-2 rounded-full border border-[#C9D8DE] bg-white/95 px-3.5 text-[12px] font-semibold text-[#0D1C36] shadow-md backdrop-blur hover:bg-[#F6F9FA]"
          },
          "Prototype Frame"
        )
      );
    }

    const mobile = mode === "mobile";
    const W = mobile ? 390 : 1440;
    const H = mobile ? 844 : 900;
    const scale = fit ? Math.min(1, avail / W) : 1;

    function seg(active) {
      return cx(
        "btn-press inline-flex min-h-[40px] items-center gap-2 px-4 text-[13px] font-medium transition-colors",
        active ? "bg-[#2C4966] text-white" : "bg-white text-[#0D1C36] hover:bg-[#F6F9FA]"
      );
    }

    function resetDemoData() {
      try {
        window.localStorage.removeItem("ithero_auth_v1");
        window.localStorage.removeItem("ithero_profile_v3");
        window.localStorage.removeItem("ithero_posts_v3");
        window.localStorage.removeItem("ithero_notes_v3");
      } catch (e) {}
      window.location.reload();
    }

    return h(
      "div",
      { className: "mx-auto flex w-full flex-col gap-5", style: { maxWidth: 1480 } },
      /* Top Stage Control Bar */
      h(
        "div",
        { className: "flex flex-wrap items-center justify-between gap-3" },
        h(
          "div",
          null,
          h("h1", { className: "text-[18px] font-semibold text-[#0D1C36]" }, "IT Hero — Modular Prototype"),
          h(
            "p",
            { className: "text-[13px] text-[#51627A]" },
            "IT KMUTT B.Sc. IT Curriculum (Years 1–4) · Frame ",
            W,
            " × ",
            H,
            " px"
          )
        ),
        h(
          "div",
          { className: "flex flex-wrap items-center gap-2.5" },
          h(
            "button",
            {
              type: "button",
              onClick: resetDemoData,
              className: "btn-press min-h-[40px] rounded-xl border border-[#C9D8DE] bg-white px-3.5 text-[13px] font-medium text-[#51627A] hover:text-[#0D1C36]"
            },
            "Reset Demo Data"
          ),
          h(
            "div",
            {
              className: "inline-flex overflow-hidden rounded-xl border border-[#C9D8DE]",
              role: "group",
              "aria-label": "Viewport"
            },
            h(
              "button",
              {
                type: "button",
                "aria-pressed": mode === "desktop",
                className: seg(mode === "desktop"),
                onClick: function () {
                  setMode("desktop");
                }
              },
              "Desktop 1440"
            ),
            h(
              "button",
              {
                type: "button",
                "aria-pressed": mode === "mobile",
                className: cx(seg(mode === "mobile"), "border-l border-[#C9D8DE]"),
                onClick: function () {
                  setMode("mobile");
                }
              },
              "Mobile 390"
            ),
            h(
              "button",
              {
                type: "button",
                "aria-pressed": mode === "full",
                className: cx(seg(mode === "full"), "border-l border-[#C9D8DE]"),
                onClick: function () {
                  setMode("full");
                }
              },
              "Full Screen"
            )
          ),
          h(
            "div",
            {
              className: "inline-flex overflow-hidden rounded-xl border border-[#C9D8DE]",
              role: "group",
              "aria-label": "Zoom"
            },
            h(
              "button",
              {
                type: "button",
                "aria-pressed": fit,
                className: seg(fit),
                onClick: function () {
                  setFit(true);
                }
              },
              "Fit"
            ),
            h(
              "button",
              {
                type: "button",
                "aria-pressed": !fit,
                className: cx(seg(!fit), "border-l border-[#C9D8DE]"),
                onClick: function () {
                  setFit(false);
                }
              },
              "100%"
            )
          )
        )
      ),
      /* Device Viewport Stage */
      h(
        "div",
        { ref: stage, className: "w-full", style: { overflowX: "auto", paddingBottom: 8 } },
        h(
          "div",
          { style: { width: W * scale, height: H * scale, margin: "0 auto" } },
          h(
            "div",
            {
              className: "rounded-[20px] border border-[#C9D8DE] shadow-xl",
              style: {
                width: W,
                height: H,
                transform: "scale(" + scale + ")",
                transformOrigin: "top left",
                overflow: "hidden",
                background: "#F6F9FA"
              }
            },
            h(Prototype, { mobile: mobile })
          )
        )
      )
    );
  }

  ReactDOM.createRoot(document.getElementById("root")).render(h(App, null));
})();

