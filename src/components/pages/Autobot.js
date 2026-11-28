/* ==========================================================================
   IT Hero — 5) Autobot Page
   ========================================================================== */

window.ITHeroPages = window.ITHeroPages || {};

(function () {
  const h = React.createElement;
  const { useState, useRef, useEffect } = React;
  const { cx, btnPrimary, inputCls, useApp } = window.ITHeroUtils;
  const { Icon } = window.ITHeroIcons;
  const { Page, PageHeader } = window.ITHeroCommon;
  const { TOP_QUESTIONS, ANSWERS, COURSE_CATALOG, TRACKS } = window.ITHeroData;

  const TOPICS = [
    ["general", "General Question (คำถามทั่วไป)"],
    ["useful", "Most Useful Questions (คำถามยอดนิยม)"],
    ["admin", "Contact Admin (ติดต่อแอดมิน)"]
  ];

  function BotAvatar({ size = 36 }) {
    return h(
      "span",
      {
        className: "flex shrink-0 items-center justify-center rounded-full bg-navy text-mint",
        style: { width: size, height: size }
      },
      h(Icon, { n: "bot", size: size * 0.55 })
    );
  }

  function Autobot() {
    const { mobile } = useApp();
    const [msgs, setMsgs] = useState([{ id: 0, role: "bot", kind: "welcome" }]);
    const [typing, setTyping] = useState(false);
    const [text, setText] = useState("");
    const box = useRef(null);
    const idc = useRef(1);
    const timer = useRef(null);

    useEffect(function () {
      return function () {
        clearTimeout(timer.current);
      };
    }, []);

    useEffect(
      function () {
        if (box.current && (msgs.length > 1 || typing)) {
          box.current.scrollTop = box.current.scrollHeight;
        }
      },
      [msgs, typing]
    );

    function answerFor(key, raw) {
      if (key === "general") {
        return {
          text: "ถามเรื่องการวางแผนการเรียน การเตรียมสอบ การเลือก Track หรือพิมพ์รหัสวิชา (เช่น INT101, INT120, INT241) เข้ามาได้เลยครับ เดี๋ยวช่วยค้นคำตอบให้ทันที!",
          chips: TOP_QUESTIONS.slice(0, 3)
        };
      }
      if (key === "useful") {
        return {
          intro: "คำถามที่ถูกถามบ่อยที่สุด: " + TOP_QUESTIONS[0],
          text: ANSWERS[0].text,
          items: ANSWERS[0].items,
          chips: ANSWERS[0].chips
        };
      }
      if (key === "admin") {
        return {
          text: "ช่องทางติดต่อทีมงานแอดมิน IT Hero:",
          items: [
            "• อีเมลติดต่อ: ithero.admin@mail.kmutt.ac.th",
            "• ข้อมูลที่ควรแจ้ง: รหัสนักศึกษา, ชื่อวิชา/หน้าเว็บที่พบปัญหา หรือข้อเสนอแนะเพิ่มเติม",
            "• ระยะเวลาตอบกลับ: ภายใน 1–2 วันทำการครับ"
          ]
        };
      }
      if (typeof key === "number" && ANSWERS[key]) {
        return {
          text: ANSWERS[key].text,
          items: ANSWERS[key].items,
          chips: ANSWERS[key].chips
        };
      }

      const s = (raw || "").trim();
      const lower = s.toLowerCase();

      /* 1. ค้นหาข้อมูลรายวิชาจริงตามรหัสวิชา เช่น INT101, INT120, GEN121 */
      const codeMatch = s.toUpperCase().match(/\b(INT|GEN|LNG)\s*-?\s*(\d{3})\b/);
      if (codeMatch && COURSE_CATALOG) {
        const cleanCode = codeMatch[1] + codeMatch[2];
        const course = COURSE_CATALOG[cleanCode];
        if (course) {
          return {
            intro: "ข้อมูลรายวิชา " + course.code + " · " + course.name,
            text: "หน่วยกิต: " + (course.creditDetail || course.credits + " หน่วยกิต"),
            items: [
              "• เนื้อหาที่เรียน (What): " + course.what,
              "• เหตุผลที่ต้องเรียน (Why): " + course.why
            ],
            chips: ["เลือก Track สายอาชีพไหนดีตอนปี 2", "หาชีทสรุปวิชา INT100 / INT101 ได้ที่ไหน"]
          };
        }
      }

      /* 2. คำถามเรื่องค่าเทอม / หน่วยกิต */
      if (/ค่าเทอม|ค่าเล่าเรียน|หน่วยกิต|128|45,?100/.test(lower)) {
        return ANSWERS[5];
      }

      /* 3. คำถามเรื่องสายอาชีพ / Track */
      if (/track|แทรค|สายอาชีพ|เลือกสาย/.test(lower)) {
        return {
          text: "รายชื่อสายอาชีพ (Career Track) ทั้งหมด 9 สายในหลักสูตร IT KMUTT:",
          items: (TRACKS || []).map(function (t) {
            return "• " + t[1] + " — " + t[2];
          }),
          chips: ["ฝึกงาน / สหกิจศึกษาต้องเตรียมอะไรบ้าง", "แนวทางการเตรียมตัวเข้าเรียน IT ปี 1"]
        };
      }

      /* 4. คำถามเรื่องฝึกงาน / สหกิจ */
      if (/ฝึกงาน|สหกิจ|intern|int509|พอร์ต|resume/.test(lower)) {
        return ANSWERS[3];
      }

      /* 5. คำถามเรื่องชีทสรุป */
      if (/note|summary|pdf|สรุป|ชีท/.test(lower)) {
        return ANSWERS[4];
      }

      /* 6. คำถามเรื่องเตรียมตัวปี 1 / เรียนยังไงไม่ติด F */
      if (/ปี\s*1|เตรียมตัว|น้องใหม่|freshy/.test(lower)) {
        return ANSWERS[1];
      }
      if (/ติด\s*f|เกรด|สอบ|f\b/.test(lower)) {
        return ANSWERS[0];
      }

      if (/กินไร|อาหาร|โรงอาหาร|บางมด/.test(lower)) {
        return {
          text: "โพยร้านเด็ดรอบ มจธ. (บางมด):",
          items: [
            "• โรงอาหารกลางพระจอม & ใต้ตึกเรียนรวม CB2: ประหยัด สะดวก และคิวไว",
            "• ซอยประชาอุทิศ 45 & หน้าม.: มีทั้งข้าวมันไก่ ก๋วยเตี๋ยว และคาเฟ่นั่งปั่นโปรเจกต์!"
          ],
          chips: TOP_QUESTIONS.slice(0, 2)
        };
      }

      return {
        text: "ยังไม่พบข้อมูลที่ตรงกับคำถามนี้โดยตรง ลองพิมพ์รหัสวิชา (เช่น INT101, INT120, INT241) หรือเลือกดูคำถามยอดฮิตด้านล่างได้เลยครับ:",
        chips: TOP_QUESTIONS.slice(0, 3)
      };
    }

    function send(label, key) {
      const uid = idc.current++;
      setMsgs(function (m) {
        return m.concat([{ id: uid, role: "user", text: label }]);
      });
      setTyping(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(function () {
        const reply = answerFor(key, label);
        const bid = idc.current++;
        setTyping(false);
        setMsgs(function (m) {
          return m.concat([Object.assign({ id: bid, role: "bot" }, reply)]);
        });
      }, 360);
    }

    function submit() {
      if (!text.trim()) return;
      const q = text.trim();
      setText("");
      send(q, null);
    }

    function sendWelcomeLoop() {
      const uid = idc.current++;
      const bid = idc.current++;
      setMsgs(function (m) {
        return m.concat([
          { id: uid, role: "user", text: "กลับไปเมนูเริ่มต้น" },
          { id: bid, role: "bot", kind: "welcome" }
        ]);
      });
    }

    return h(
      Page,
      null,
      h(PageHeader, {
        title: "Autobot",
        sub: "ศูนย์รวมคำถามยอดฮิตและข้อมูลรายวิชา IT KMUTT"
      }),
      h(
        "div",
        {
          className: cx("grid gap-5", mobile ? "grid-cols-1" : "grid-cols-[320px_1fr]")
        },
        /* Sidebar: Top Questions */
        h(
          "aside",
          {
            className: "anim-fade-up rounded-xl border border-line bg-white p-5 shadow-sm",
            "aria-label": "Top Questions"
          },
          h("h2", { className: "mb-3 text-[18px] font-semibold text-navy" }, "Top Questions (คำถามยอดฮิต)"),
          h(
            "div",
            { className: cx("flex flex-col gap-2.5") },
            TOP_QUESTIONS.map(function (t, i) {
              return h(
                "button",
                {
                  key: t,
                  type: "button",
                  onClick: function () {
                    send(t, i);
                  },
                  className: cx(
                    "anim-fade-up btn-press hover-lift flex min-h-[48px] w-full items-center gap-3 rounded-xl border border-line bg-ice px-4 py-2.5 text-left text-[14px] text-navy transition-colors hover:border-ocean hover:bg-mint/50",
                    "stagger-" + ((i % 6) + 1)
                  )
                },
                h("span", { className: "font-mono text-[13px] font-semibold text-ocean shrink-0" }, "#" + (i + 1)),
                h("span", { className: "flex-1 leading-snug" }, t)
              );
            })
          )
        ),

        /* Main Chat Window */
        h(
          "section",
          {
            className: "anim-fade-up stagger-1 flex flex-col overflow-hidden rounded-xl border border-line bg-white shadow-sm",
            style: { height: mobile ? 560 : 640 },
            "aria-label": "Chat"
          },
          h(
            "div",
            { className: "flex items-center gap-3 bg-navy px-5 py-4 text-white" },
            h(BotAvatar, { size: 40 }),
            h(
              "div",
              null,
              h("h2", { className: "text-[18px] font-semibold" }, "ผู้ช่วยตอบคำถาม IT Hero"),
              h(
                "p",
                { className: "mt-0.5 flex items-center gap-1.5 text-[12px] text-mint/90" },
                h("span", { className: "inline-block h-2 w-2 animate-pulse rounded-full bg-emerald-400" }),
                "พิมพ์รหัสวิชา (เช่น INT101) หรือเลือกคำถามที่สงสัยได้เลย"
              )
            )
          ),
          h(
            "div",
            {
              ref: box,
              className: "flex flex-1 flex-col gap-4 overflow-y-auto bg-ice p-5",
              "aria-live": "polite"
            },
            msgs.map(function (m) {
              if (m.role === "user") {
                return h(
                  "div",
                  { key: m.id, className: "anim-slide-right flex justify-end" },
                  h(
                    "div",
                    { className: "max-w-[80%] rounded-2xl rounded-br-md bg-steel px-4 py-2.5 text-white shadow-sm" },
                    m.text
                  )
                );
              }
              return h(
                "div",
                { key: m.id, className: "anim-fade-up flex items-start gap-3" },
                h(BotAvatar, null),
                h(
                  "div",
                  {
                    className: "flex max-w-[88%] flex-col gap-3 rounded-2xl rounded-tl-md border border-line bg-white px-4 py-3 text-navy shadow-sm"
                  },
                  m.kind === "welcome"
                    ? h(
                        React.Fragment,
                        null,
                        h(
                          "p",
                          null,
                          "สวัสดีครับ เลือกหัวข้อที่ต้องการสอบถามด้านล่าง หรือพิมพ์รหัสวิชา (เช่น INT101) / คำถามในช่องแชตได้เลย"
                        ),
                        h(
                          "div",
                          { className: "flex flex-col gap-2" },
                          TOPICS.map(function ([k, l]) {
                            return h(
                              "button",
                              {
                                key: k,
                                type: "button",
                                onClick: function () {
                                  send(l, k);
                                },
                                className: "btn-press flex min-h-[44px] items-center gap-2 rounded-xl border border-ocean/50 bg-white px-3.5 text-left text-[15px] font-medium text-steel transition-colors hover:bg-mint/60"
                              },
                              h(Icon, { n: "arrowRight", size: 16 }),
                              l
                            );
                          })
                        )
                      )
                    : h(
                        React.Fragment,
                        null,
                        m.intro && h("p", { className: "text-[13px] font-semibold text-ocean" }, m.intro),
                        h("p", { className: "font-medium leading-relaxed" }, m.text),
                        m.items &&
                          m.items.length > 0 &&
                          h(
                            "ul",
                            { className: "flex flex-col gap-1.5 rounded-xl bg-ice p-3.5 text-[14px] leading-relaxed text-navy/90 border border-line/70" },
                            m.items.map(function (line, idx) {
                              return h("li", { key: idx }, line);
                            })
                          ),
                        m.chips &&
                          m.chips.length > 0 &&
                          h(
                            "div",
                            { className: "flex flex-wrap gap-2" },
                            m.chips.map(function (c) {
                              return h(
                                "button",
                                {
                                  key: c,
                                  type: "button",
                                  onClick: function () {
                                    send(c, TOP_QUESTIONS.indexOf(c));
                                  },
                                  className: "btn-press min-h-[36px] rounded-full bg-mint px-3.5 text-[13px] font-medium text-navy hover:bg-ocean/30"
                                },
                                c
                              );
                            })
                          ),
                        h(
                          "div",
                          { className: "border-t border-line pt-2.5" },
                          h(
                            "button",
                            {
                              type: "button",
                              onClick: sendWelcomeLoop,
                              className: "btn-press inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-ocean/40 bg-ice px-3.5 text-[13px] font-semibold text-steel transition-colors hover:border-steel hover:bg-mint/60"
                            },
                            h(Icon, { n: "rotateCcw", size: 14 }),
                            "กลับไปเมนูเริ่มต้น / ถามหัวข้ออื่น"
                          )
                        )
                      )
                )
              );
            }),
            typing &&
              h(
                "div",
                { className: "anim-fade-up flex items-start gap-3", "aria-label": "Autobot is typing" },
                h("div", { className: "anim-pulse-soft rounded-full ring-2 ring-mint/80" }, h(BotAvatar, null)),
                h(
                  "div",
                  { className: "flex gap-1.5 rounded-2xl rounded-tl-md border border-line bg-white px-4 py-4" },
                  [0, 1, 2].map(function (i) {
                    return h("span", {
                      key: i,
                      className: "h-2 w-2 animate-bounce rounded-full bg-ocean",
                      style: { animationDelay: i * 120 + "ms" }
                    });
                  })
                )
              )
          ),
          h(
            "div",
            { className: "flex gap-2 border-t border-line bg-white p-3" },
            h("input", {
              id: "bot-input",
              value: text,
              onChange: function (e) {
                setText(e.target.value);
              },
              onKeyDown: function (e) {
                if (e.key === "Enter") submit();
              },
              placeholder: "พิมพ์รหัสวิชา เช่น INT101, INT120 หรือถามเรื่อง Track, ฝึกงาน, ค่าเทอม...",
              "aria-label": "Message to Autobot",
              className: inputCls
            }),
            h(
              "button",
              {
                type: "button",
                className: btnPrimary,
                onClick: submit,
                "aria-label": "Send message"
              },
              h(Icon, { n: "send", size: 18 })
            )
          )
        )
      )
    );
  }

  window.ITHeroPages.Autobot = Autobot;
})();
