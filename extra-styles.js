// Extra 102 Motion Styles: 14 GitHub Motion Engines + Viral Social Media References (TikTok / Reels / Shorts / Shopee / Doc / SaaS / Retro)
window.EXTRA_ITEMS = [
  // =========================================================================
  // 1. MOTION ENGINES — 14 GITHUB KITS (18 styles: ENG-01 .. ENG-18)
  // =========================================================================
  {
    id: "ENG-01",
    cat: "engine",
    tag: "Remotion · React",
    title: "Remotion React Composition",
    desc: "คอมโพเนนต์วิดีโอ React แบบ frame-accurate (remotion-dev/skills) พร้อม spring pop & เลขเฟรมวิ่งจริง",
    stageClass: "",
    html: `<div style="display:flex;flex-direction:column;align-items:center;gap:8px;">
      <div class="e1-box" style="padding:10px 16px;border-radius:12px;background:linear-gradient(135deg,#0b84f3,#38bdf8);color:#fff;font-size:13px;font-weight:700;box-shadow:0 10px 24px rgba(11,132,243,0.35);">⚛️ &lt;Composition /&gt;</div>
      <div class="e1-bar" style="width:120px;height:6px;border-radius:99px;background:#1e293b;overflow:hidden;"><div class="e1-fill" style="width:0%;height:100%;background:#38bdf8;"></div></div>
    </div>`,
    animate: (el) => {
      const box = el.querySelector(".e1-box");
      const fill = el.querySelector(".e1-fill");
      return gsap.timeline({ repeat: -1, repeatDelay: 0.4 })
        .fromTo(box, { scale: 0.7, y: 12, opacity: 0 }, { scale: 1, y: 0, opacity: 1, duration: 0.55, ease: "back.out(1.8)" })
        .to(fill, { width: "100%", duration: 1.1, ease: "power1.inOut" }, "-=0.2")
        .to(box, { scale: 1.06, duration: 0.25, yoyo: true, repeat: 1 });
    }
  },
  {
    id: "ENG-02",
    cat: "engine",
    tag: "Remotion · Captions",
    title: "Remotion Spring Word Pop",
    desc: "ซับคำต่อคำเด้งด้วยฟิสิกส์ spring() สไตล์ Remotion TikTok template คมชัดทุกเฟรม 60fps",
    stageClass: "cam-bg",
    html: `<div style="display:flex;gap:6px;align-items:center;">
      <span class="e2-w" style="font-size:16px;font-weight:800;color:#fff;padding:3px 7px;border-radius:6px;">ทำคลิป</span>
      <span class="e2-w" style="font-size:16px;font-weight:800;color:#111;background:#facc15;padding:3px 7px;border-radius:6px;">ไวรัล</span>
      <span class="e2-w" style="font-size:16px;font-weight:800;color:#fff;padding:3px 7px;border-radius:6px;">60FPS</span>
    </div>`,
    animate: (el) => {
      const ws = el.querySelectorAll(".e2-w");
      return gsap.timeline({ repeat: -1, repeatDelay: 0.5 })
        .fromTo(ws, { scale: 0.3, y: 16, opacity: 0 }, { scale: 1, y: 0, opacity: 1, stagger: 0.22, duration: 0.4, ease: "back.out(2.2)" });
    }
  },
  {
    id: "ENG-03",
    cat: "engine",
    tag: "Motion Canvas · TS",
    title: "Motion Canvas Code-to-Video",
    desc: "แอนิเมชันโค้ดและไดอะแกรมซิงก์กันด้วย Motion Canvas (TypeScript) เหมาะกับคลิปเทค/อธิบายระบบ",
    stageClass: "",
    html: `<div style="display:flex;gap:10px;align-items:center;">
      <div style="background:#0f172a;border:1px solid #334155;border-radius:8px;padding:8px 10px;font-family:monospace;font-size:10px;color:#93c5fd;line-height:1.5;">
        <div class="e3-l">yield* circle</div>
        <div class="e3-l" style="color:#4ade80;">.scale(1.4, 0.5)</div>
      </div>
      <div class="e3-c" style="width:36px;height:36px;border-radius:50%;background:linear-gradient(135deg,#f472b6,#a855f7);"></div>
    </div>`,
    animate: (el) => {
      const ls = el.querySelectorAll(".e3-l");
      const c = el.querySelector(".e3-c");
      return gsap.timeline({ repeat: -1, repeatDelay: 0.4 })
        .fromTo(ls, { opacity: 0.2, x: -6 }, { opacity: 1, x: 0, stagger: 0.3, duration: 0.35 })
        .to(c, { scale: 1.38, borderRadius: "10px", rotation: 90, duration: 0.55, ease: "power2.inOut" })
        .to(c, { scale: 1, borderRadius: "50%", rotation: 0, duration: 0.5, delay: 0.35 });
    }
  },
  {
    id: "ENG-04",
    cat: "engine",
    tag: "Motion Canvas · Flow",
    title: "Motion Canvas Spline Signal",
    desc: "เส้นเชื่อมต่อ Node พร้อมเม็ดแสงวิ่งส่งสัญญาณ เหมาะอธิบาย AI Workflow และสถาปัตยกรรม",
    stageClass: "",
    html: `<div style="position:relative;width:190px;height:60px;display:flex;align-items:center;justify-content:space-between;">
      <div style="width:42px;height:32px;border-radius:8px;background:#1e293b;border:1px solid #38bdf8;color:#38bdf8;font-size:10px;display:flex;align-items:center;justify-content:center;">IN</div>
      <div style="flex:1;height:2px;background:#334155;position:relative;margin:0 4px;"><div class="e4-dot" style="position:absolute;top:-4px;left:0;width:10px;height:10px;border-radius:50%;background:#38bdf8;box-shadow:0 0 12px #38bdf8;"></div></div>
      <div style="width:42px;height:32px;border-radius:8px;background:#1e293b;border:1px solid #a855f7;color:#d8b4fe;font-size:10px;display:flex;align-items:center;justify-content:center;">AI</div>
      <div style="flex:1;height:2px;background:#334155;position:relative;margin:0 4px;"><div class="e4-dot2" style="position:absolute;top:-4px;left:0;width:10px;height:10px;border-radius:50%;background:#4ade80;box-shadow:0 0 12px #4ade80;"></div></div>
      <div style="width:42px;height:32px;border-radius:8px;background:#1e293b;border:1px solid #4ade80;color:#4ade80;font-size:10px;display:flex;align-items:center;justify-content:center;">OUT</div>
    </div>`,
    animate: (el) => {
      const d1 = el.querySelector(".e4-dot");
      const d2 = el.querySelector(".e4-dot2");
      return gsap.timeline({ repeat: -1, repeatDelay: 0.25 })
        .fromTo(d1, { left: "0%", opacity: 0 }, { left: "82%", opacity: 1, duration: 0.55, ease: "power2.inOut" })
        .to(d1, { opacity: 0, duration: 0.1 })
        .fromTo(d2, { left: "0%", opacity: 0 }, { left: "82%", opacity: 1, duration: 0.55, ease: "power2.inOut" })
        .to(d2, { opacity: 0, duration: 0.1 });
    }
  },
  {
    id: "ENG-05",
    cat: "engine",
    tag: "Motion · Framer",
    title: "Motion Shared-Layout Morph",
    desc: "การ์ดขยาย/ย่อแบบ Shared Layout Spring (motiondivision/motion) ลื่นนุ่มระดับแอป iOS",
    stageClass: "cam-bg",
    html: `<div class="e5-card" style="width:74px;height:44px;border-radius:14px;background:linear-gradient(135deg,#fff,#e2e8f0);color:#0f172a;display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:700;box-shadow:0 12px 24px rgba(0,0,0,0.35);">⚡ Motion</div>`,
    animate: (el) => {
      const c = el.querySelector(".e5-card");
      return gsap.timeline({ repeat: -1, yoyo: true, repeatDelay: 0.35 })
        .to(c, { width: 170, height: 68, borderRadius: "20px", duration: 0.65, ease: "elastic.out(1, 0.7)" });
    }
  },
  {
    id: "ENG-06",
    cat: "engine",
    tag: "Ola · Physics",
    title: "Ola Smooth Physics Lerp",
    desc: "การไล่ค่าตัวเลขและกราฟแบบมีแรงเฉื่อยลื่นไหล (franciscop/ola) ไม่มีอาการกระตุกตอนเปลี่ยนค่า",
    stageClass: "",
    html: `<div style="width:165px;display:flex;flex-direction:column;gap:8px;">
      <div style="display:flex;justify-content:space-between;font-size:11px;color:#94a3b8;"><span>Inertia Lerp</span><span class="e6-n" style="color:#facc15;font-weight:700;">0%</span></div>
      <div style="height:10px;border-radius:99px;background:#1e293b;overflow:hidden;"><div class="e6-b" style="height:100%;width:10%;border-radius:99px;background:linear-gradient(90deg,#f59e0b,#facc15);"></div></div>
    </div>`,
    animate: (el) => {
      const b = el.querySelector(".e6-b");
      const n = el.querySelector(".e6-n");
      const obj = { v: 12 };
      return gsap.timeline({ repeat: -1, yoyo: true, repeatDelay: 0.3 })
        .to(obj, {
          v: 96, duration: 1.1, ease: "power3.inOut",
          onUpdate: () => {
            const p = Math.round(obj.v);
            b.style.width = p + "%";
            n.textContent = p + "%";
          }
        });
    }
  },
  {
    id: "ENG-07",
    cat: "engine",
    tag: "Anime.js · Grid",
    title: "Anime.js Stagger Ripple Grid",
    desc: "คลื่นจุด Stagger กระเพื่อมจากศูนย์กลาง (juliangarnier/anime) สุดเท่สำหรับพื้นหลังและ Transition",
    stageClass: "",
    html: `<div style="display:grid;grid-template-columns:repeat(5,14px);gap:7px;">
      ${Array.from({ length: 15 }).map(() => `<div class="e7-d" style="width:14px;height:14px;border-radius:4px;background:#f25c2a;"></div>`).join("")}
    </div>`,
    animate: (el) => {
      const ds = el.querySelectorAll(".e7-d");
      return gsap.timeline({ repeat: -1, yoyo: true, repeatDelay: 0.2 })
        .to(ds, { scale: 0.25, borderRadius: "50%", backgroundColor: "#facc15", stagger: { amount: 0.65, from: "center", grid: [3, 5] }, duration: 0.45, ease: "power2.inOut" });
    }
  },
  {
    id: "ENG-08",
    cat: "engine",
    tag: "Anime.js · SVG",
    title: "Anime.js Neon Line Draw",
    desc: "วาดเส้น SVG stroke-dashoffset เรืองแสงแบบ Anime.js ใช้ขีดเส้นเน้นจุดเด่นหรือวาดโลโก้",
    stageClass: "",
    html: `<svg width="150" height="64" viewBox="0 0 150 64">
      <path class="e8-p" d="M12 46 Q 42 6, 75 34 T 138 18" fill="none" stroke="#38bdf8" stroke-width="4" stroke-linecap="round" stroke-dasharray="190" stroke-dashoffset="190" style="filter:drop-shadow(0 0 6px #38bdf8);"/>
    </svg>`,
    animate: (el) => {
      const p = el.querySelector(".e8-p");
      return gsap.timeline({ repeat: -1, yoyo: true, repeatDelay: 0.3 })
        .to(p, { strokeDashoffset: 0, duration: 1.0, ease: "power2.inOut" });
    }
  },
  {
    id: "ENG-09",
    cat: "engine",
    tag: "Manim · 3B1B",
    title: "Manim Math Equation Write-On",
    desc: "สไตล์ 3Blue1Brown (ManimCommunity/manim) เขียนสูตรคณิต/กราฟเรืองแสงบนพื้นดำสายอธิบายความรู้",
    stageClass: "",
    html: `<div style="display:flex;flex-direction:column;align-items:center;gap:6px;font-family:Georgia,serif;">
      <div class="e9-eq" style="font-size:22px;color:#58c4dd;letter-spacing:0.04em;text-shadow:0 0 14px rgba(88,196,221,0.45);">e<sup>iπ</sup> + 1 = 0</div>
      <div class="e9-sub" style="font-size:10px;color:#fcba03;font-family:sans-serif;letter-spacing:0.12em;">MANIM ENGINE</div>
    </div>`,
    animate: (el) => {
      const eq = el.querySelector(".e9-eq");
      const sub = el.querySelector(".e9-sub");
      return gsap.timeline({ repeat: -1, repeatDelay: 0.6 })
        .fromTo(eq, { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)", duration: 1.0, ease: "power2.inOut" })
        .fromTo(sub, { opacity: 0, y: 6 }, { opacity: 1, y: 0, duration: 0.35 }, "-=0.2");
    }
  },
  {
    id: "ENG-10",
    cat: "engine",
    tag: "Manim · Graph",
    title: "Manim Coordinate Curve Morph",
    desc: "แกนพิกัด X-Y พร้อมเส้นกราฟสีฟ้า-ทองขยับเปลี่ยนรูป เหมาะกับคลิป Data Science / การเงิน / วิทยาศาสตร์",
    stageClass: "",
    html: `<svg width="160" height="86" viewBox="0 0 160 86">
      <line x1="16" y1="70" x2="148" y2="70" stroke="#475569" stroke-width="1.5"/>
      <line x1="24" y1="10" x2="24" y2="78" stroke="#475569" stroke-width="1.5"/>
      <path class="e10-c" d="M24 64 C 55 62, 75 18, 144 16" fill="none" stroke="#fcba03" stroke-width="3" stroke-dasharray="160" stroke-dashoffset="160"/>
      <circle class="e10-pt" cx="144" cy="16" r="4.5" fill="#58c4dd" opacity="0"/>
    </svg>`,
    animate: (el) => {
      const c = el.querySelector(".e10-c");
      const pt = el.querySelector(".e10-pt");
      return gsap.timeline({ repeat: -1, repeatDelay: 0.5 })
        .to(c, { strokeDashoffset: 0, duration: 1.0, ease: "power2.out" })
        .to(pt, { opacity: 1, scale: 1.4, transformOrigin: "center", duration: 0.3 });
    }
  },
  {
    id: "ENG-11",
    cat: "engine",
    tag: "Shifty · Tween",
    title: "Shifty Elastic Micro-Tween",
    desc: "เอ็นจิ้น Tween น้ำหนักเบาความเร็วสูง (jeremyckahn/shifty) เด้ง Elastic คมกริบสำหรับปุ่มและสติกเกอร์",
    stageClass: "cream",
    html: `<div class="e11-pill" style="padding:9px 18px;border-radius:99px;background:#111827;color:#fff;font-size:12px;font-weight:700;">⚡ SHIFTY POP</div>`,
    animate: (el) => {
      const p = el.querySelector(".e11-pill");
      return gsap.timeline({ repeat: -1, repeatDelay: 0.4 })
        .fromTo(p, { scale: 0.5, rotation: -10 }, { scale: 1.12, rotation: 0, backgroundColor: "#f25c2a", duration: 0.65, ease: "elastic.out(1.2, 0.45)" })
        .to(p, { scale: 1, backgroundColor: "#111827", duration: 0.35, delay: 0.35 });
    }
  },
  {
    id: "ENG-12",
    cat: "engine",
    tag: "Two.js · Vector",
    title: "Two.js Procedural Geometry",
    desc: "กราฟิกเรขาคณิต 2D เวคเตอร์หมุนประสาน (jonobr1/two.js) ใช้ทำฉากเปิดหรืออินโฟกราฟิกโมเดิร์น",
    stageClass: "",
    html: `<svg width="110" height="110" viewBox="0 0 110 110">
      <rect class="e12-r1" x="28" y="28" width="54" height="54" rx="8" fill="none" stroke="#facc15" stroke-width="2.5"/>
      <polygon class="e12-r2" points="55,16 92,80 18,80" fill="none" stroke="#38bdf8" stroke-width="2.5"/>
    </svg>`,
    animate: (el) => {
      const r1 = el.querySelector(".e12-r1");
      const r2 = el.querySelector(".e12-r2");
      return gsap.timeline({ repeat: -1 })
        .to(r1, { rotation: 360, transformOrigin: "50% 50%", duration: 3.2, ease: "none" }, 0)
        .to(r2, { rotation: -360, transformOrigin: "50% 50%", duration: 3.2, ease: "none" }, 0);
    }
  },
  {
    id: "ENG-13",
    cat: "engine",
    tag: "Lottie · AE JSON",
    title: "Lottie-Web Vector Burst Icon",
    desc: "เล่นไฟล์แอนิเมชัน After Effects JSON คมชัดทุกขนาด (airbnb/lottie-web) เช่น ติ๊กถูก/พลุ/ไอคอนสินค้า",
    stageClass: "cream",
    html: `<div style="position:relative;display:flex;align-items:center;justify-content:center;">
      <div class="e13-ring" style="position:absolute;width:62px;height:62px;border-radius:50%;border:3px solid #22c55e;"></div>
      <div class="e13-chk" style="width:44px;height:44px;border-radius:50%;background:#22c55e;color:#fff;font-size:22px;display:flex;align-items:center;justify-content:center;font-weight:800;">✓</div>
    </div>`,
    animate: (el) => {
      const ring = el.querySelector(".e13-ring");
      const chk = el.querySelector(".e13-chk");
      return gsap.timeline({ repeat: -1, repeatDelay: 0.5 })
        .fromTo(chk, { scale: 0 }, { scale: 1, duration: 0.45, ease: "back.out(2.2)" })
        .fromTo(ring, { scale: 0.7, opacity: 1 }, { scale: 1.55, opacity: 0, duration: 0.65, ease: "power2.out" }, "-=0.2");
    }
  },
  {
    id: "ENG-14",
    cat: "engine",
    tag: "CreateJS · TweenJS",
    title: "TweenJS Chained Beat Steps",
    desc: "ลำดับแอนิเมชันต่อจังหวะแบบ Chained Sequence (CreateJS/TweenJS) คุมจังหวะลูกเล่นทีละสเต็ป",
    stageClass: "",
    html: `<div style="display:flex;gap:10px;align-items:center;">
      <div class="e14-b" style="width:20px;height:20px;border-radius:6px;background:#f43f5e;"></div>
      <div class="e14-b" style="width:20px;height:20px;border-radius:6px;background:#f59e0b;"></div>
      <div class="e14-b" style="width:20px;height:20px;border-radius:6px;background:#10b981;"></div>
      <div class="e14-b" style="width:20px;height:20px;border-radius:6px;background:#3b82f6;"></div>
    </div>`,
    animate: (el) => {
      const bs = el.querySelectorAll(".e14-b");
      return gsap.timeline({ repeat: -1 })
        .to(bs, { y: -18, scale: 1.2, stagger: 0.14, duration: 0.25, ease: "power2.out" })
        .to(bs, { y: 0, scale: 1, stagger: 0.14, duration: 0.25, ease: "bounce.out" }, "-=0.2");
    }
  },
  {
    id: "ENG-15",
    cat: "engine",
    tag: "Lume · 3D HTML",
    title: "Lume 3D Spatial HTML Card",
    desc: "จัดวาง HTML เป็นวัตถุ 3D พร้อมมุมกล้องและแสงเงา (lume/lume) โชว์หน้าจอสินค้าหรือแอปแบบมีมิติ",
    stageClass: "cam-bg",
    html: `<div style="perspective:500px;">
      <div class="e15-p" style="width:116px;height:70px;border-radius:12px;background:linear-gradient(135deg,#6366f1,#ec4899);border:1px solid rgba(255,255,255,0.35);color:#fff;display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:700;box-shadow:0 16px 32px rgba(0,0,0,0.45);">LUME 3D UI</div>
    </div>`,
    animate: (el) => {
      const p = el.querySelector(".e15-p");
      return gsap.timeline({ repeat: -1, yoyo: true })
        .fromTo(p, { rotateY: -26, rotateX: 12 }, { rotateY: 26, rotateX: -10, duration: 1.4, ease: "sine.inOut" });
    }
  },
  {
    id: "ENG-16",
    cat: "engine",
    tag: "gifenc · GIF",
    title: "gifenc Instant Loop Sticker",
    desc: "เรนเดอร์สติกเกอร์ GIF ลูปเนียนความเร็วสูงใน JS (mattdesl/gifenc) เอาไปแปะ Story / README / TikTok",
    stageClass: "",
    html: `<div class="e16-g" style="padding:8px 14px;border-radius:10px;border:2px dashed #a855f7;background:rgba(168,85,247,0.16);color:#e9d5ff;font-size:12px;font-weight:700;">🎞️ LOOP.GIF · 60fps</div>`,
    animate: (el) => {
      const g = el.querySelector(".e16-g");
      return gsap.timeline({ repeat: -1 })
        .to(g, { scale: 1.08, rotation: 3, duration: 0.3, ease: "steps(2)" })
        .to(g, { scale: 0.96, rotation: -3, duration: 0.3, ease: "steps(2)" })
        .to(g, { scale: 1, rotation: 0, duration: 0.3, ease: "steps(2)" });
    }
  },
  {
    id: "ENG-17",
    cat: "engine",
    tag: "Konva · 2D Canvas",
    title: "Konva Multi-Layer Canvas",
    desc: "แยกเลเยอร์ 2D Canvas ความเร็วสูง (konvajs/konva) สำหรับวางกรอบสินค้า สติกเกอร์ และป้ายราคาแบบแม่นยำ",
    stageClass: "cream",
    html: `<div style="position:relative;width:130px;height:76px;">
      <div class="e17-l1" style="position:absolute;inset:12px 18px 0 0;border-radius:10px;background:#cbd5e1;"></div>
      <div class="e17-l2" style="position:absolute;inset:6px 9px 6px 9px;border-radius:10px;background:#60a5fa;"></div>
      <div class="e17-l3" style="position:absolute;inset:0 0 12px 18px;border-radius:10px;background:#1e293b;color:#fff;font-size:11px;display:flex;align-items:center;justify-content:center;font-weight:700;">Konva Layer</div>
    </div>`,
    animate: (el) => {
      const l1 = el.querySelector(".e17-l1");
      const l2 = el.querySelector(".e17-l2");
      const l3 = el.querySelector(".e17-l3");
      return gsap.timeline({ repeat: -1, yoyo: true, repeatDelay: 0.3 })
        .to(l1, { x: -8, y: 6, duration: 0.55, ease: "power2.inOut" }, 0)
        .to(l2, { x: 0, y: 0, duration: 0.55, ease: "power2.inOut" }, 0)
        .to(l3, { x: 8, y: -6, duration: 0.55, ease: "power2.inOut" }, 0);
    }
  },
  {
    id: "ENG-18",
    cat: "engine",
    tag: "Blender · 3D MCP",
    title: "Blender 3D Studio Turntable",
    desc: "หมุนสินค้า 3D บนแท่นสตูดิโอด้วย Blender + MCP (blender/blender) แสงเงาสมจริงระดับโฆษณาแบรนด์ใหญ่",
    stageClass: "",
    html: `<div style="display:flex;flex-direction:column;align-items:center;gap:6px;">
      <div class="e18-obj" style="width:46px;height:46px;border-radius:12px;background:linear-gradient(135deg,#fb923c,#ea580c);box-shadow:0 0 24px rgba(251,146,60,0.45);display:flex;align-items:center;justify-content:center;font-size:20px;">🧊</div>
      <div style="width:96px;height:14px;border-radius:50%;background:radial-gradient(ellipse at center,rgba(251,146,60,0.5),transparent 72%);"></div>
    </div>`,
    animate: (el) => {
      const o = el.querySelector(".e18-obj");
      return gsap.timeline({ repeat: -1 })
        .to(o, { rotationY: 360, y: -6, duration: 2.2, ease: "sine.inOut" });
    }
  },

  // =========================================================================
  // 2. VIRAL HOOKS & SOCIAL UI — TIKTOK / REELS / SHORTS (20 styles: VIR-01 .. VIR-20)
  // =========================================================================
  {
    id: "VIR-01",
    cat: "viral",
    tag: "TikTok · 0.5s Hook",
    title: "0.5s Pre-Hook Flash Slam",
    desc: "แฟลชขาว-เหลืองเปิดคลิปใน 0.3 วิ + คำพาดหัวกระแทกหน้าจอ หยุดนิ้วคนไถฟีดทันที",
    stageClass: "",
    html: `<div style="position:relative;width:100%;height:100%;display:flex;align-items:center;justify-content:center;">
      <div class="v1-fl" style="position:absolute;inset:0;background:#facc15;opacity:0;"></div>
      <div class="v1-tx" style="font-size:22px;font-weight:800;color:#fff;text-shadow:0 4px 16px rgba(0,0,0,0.6);">หยุดไถก่อน!!</div>
    </div>`,
    animate: (el) => {
      const fl = el.querySelector(".v1-fl");
      const tx = el.querySelector(".v1-tx");
      return gsap.timeline({ repeat: -1, repeatDelay: 0.7 })
        .fromTo(fl, { opacity: 0.9 }, { opacity: 0, duration: 0.25 })
        .fromTo(tx, { scale: 2.4, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.28, ease: "power4.out" }, 0);
    }
  },
  {
    id: "VIR-02",
    cat: "viral",
    tag: "Reels · UI Hook",
    title: "Fake Incoming Call Hook",
    desc: "หน้าจอสายเรียกเข้ามือถือสั่นดึงความสนใจ (เช่น 'แฟนเก่าโทรมา' / 'ของลด 80% โทรตาม')",
    stageClass: "",
    html: `<div class="v2-call" style="width:176px;padding:10px 12px;border-radius:16px;background:rgba(15,23,42,0.95);border:1px solid #334155;display:flex;align-items:center;justify-content:space-between;">
      <div><div style="font-size:9px;color:#94a3b8;">สายเรียกเข้า...</div><div style="font-size:12px;font-weight:700;color:#fff;">Shopee ดีลลับ 🔥</div></div>
      <div class="v2-btn" style="width:28px;height:28px;border-radius:50%;background:#22c55e;color:#fff;display:flex;align-items:center;justify-content:center;font-size:13px;">📞</div>
    </div>`,
    animate: (el) => {
      const btn = el.querySelector(".v2-btn");
      return gsap.timeline({ repeat: -1 })
        .to(btn, { rotation: 16, scale: 1.12, duration: 0.12, yoyo: true, repeat: 5 })
        .to(btn, { rotation: 0, scale: 1, duration: 0.5 });
    }
  },
  {
    id: "VIR-03",
    cat: "viral",
    tag: "Social · Chat UI",
    title: "iMessage / LINE Chat Drama",
    desc: "กล่องแชทเด้งโต้ตอบกันพร้อมจุดกำลังพิมพ์ (...) ใช้เปิดเรื่องเล่าหรือคำถามที่คนดูอิน",
    stageClass: "cream",
    html: `<div style="width:175px;display:flex;flex-direction:column;gap:6px;">
      <div class="v3-m1" style="align-self:flex-start;background:#e2e8f0;color:#111;padding:6px 10px;border-radius:12px 12px 12px 3px;font-size:11px;">ใช้ดีจริงเหรอแก? 🤔</div>
      <div class="v3-m2" style="align-self:flex-end;background:#22c55e;color:#fff;padding:6px 10px;border-radius:12px 12px 3px 12px;font-size:11px;">โคตรจึ้ง! กดไป 3 รอบแล้ว</div>
    </div>`,
    animate: (el) => {
      const m1 = el.querySelector(".v3-m1");
      const m2 = el.querySelector(".v3-m2");
      return gsap.timeline({ repeat: -1, repeatDelay: 0.6 })
        .fromTo(m1, { scale: 0.7, y: 8, opacity: 0 }, { scale: 1, y: 0, opacity: 1, duration: 0.35, ease: "back.out(1.7)" })
        .fromTo(m2, { scale: 0.7, y: 8, opacity: 0 }, { scale: 1, y: 0, opacity: 1, duration: 0.35, ease: "back.out(1.7)" }, "+=0.25");
    }
  },
  {
    id: "VIR-04",
    cat: "viral",
    tag: "iOS · Alert Hook",
    title: "Lock Screen Notification Flood",
    desc: "แจ้งเตือน iOS เด้งรัวๆ ซ้อนกัน (ยอดขายเข้า / รีวิวเด้ง / แจ้งเตือนสำคัญ) เพิ่มความอยากดู",
    stageClass: "cam-bg",
    html: `<div style="width:175px;display:flex;flex-direction:column;gap:5px;">
      <div class="v4-n" style="padding:6px 10px;border-radius:10px;background:rgba(255,255,255,0.14);backdrop-filter:blur(8px);font-size:10px;color:#fff;">🔔 ยอดสั่งซื้อใหม่ +฿1,290</div>
      <div class="v4-n" style="padding:6px 10px;border-radius:10px;background:rgba(255,255,255,0.14);backdrop-filter:blur(8px);font-size:10px;color:#fff;">⭐ รีวิว 5 ดาว: ส่งไวมาก!</div>
    </div>`,
    animate: (el) => {
      const ns = el.querySelectorAll(".v4-n");
      return gsap.timeline({ repeat: -1, repeatDelay: 0.6 })
        .fromTo(ns, { y: -18, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.25, duration: 0.38, ease: "power3.out" });
    }
  },
  {
    id: "VIR-05",
    cat: "viral",
    tag: "Hormozi · Viral",
    title: "Alex Hormozi Mega Word Pop",
    desc: "ซับคำใหญ่ตัวหนาเน้นสีสลับ เขียว-เหลือง-แดง จังหวะเร็วแบบ Alex Hormozi ดัน Retention สูงสุด",
    stageClass: "",
    html: `<div style="display:flex;flex-direction:column;align-items:center;line-height:1.05;">
      <div class="v5-a" style="font-size:20px;font-weight:900;color:#fff;-webkit-text-stroke:1.5px #000;">อย่าซื้อ</div>
      <div class="v5-b" style="font-size:24px;font-weight:900;color:#4ade80;-webkit-text-stroke:1.5px #000;">ถ้ายังไม่ดู!</div>
    </div>`,
    animate: (el) => {
      const a = el.querySelector(".v5-a");
      const b = el.querySelector(".v5-b");
      return gsap.timeline({ repeat: -1, repeatDelay: 0.4 })
        .fromTo(a, { scale: 0.6, opacity: 0 }, { scale: 1.05, opacity: 1, duration: 0.22, ease: "back.out(2)" })
        .fromTo(b, { scale: 0.6, opacity: 0 }, { scale: 1.12, opacity: 1, duration: 0.24, ease: "back.out(2.2)" }, "+=0.12");
    }
  },
  {
    id: "VIR-06",
    cat: "viral",
    tag: "Iman Gadzhi · Lux",
    title: "Iman Gadzhi Dark Luxury Text",
    desc: "ตัวอักษรโทนมืด-ทองหรูหราพร้อมแสง Sweep พาดผ่าน เหมาะกับคอนเทนต์ธุรกิจ การเงิน สินค้าพรีเมียม",
    stageClass: "",
    html: `<div style="position:relative;overflow:hidden;padding:8px 14px;border-radius:10px;border:1px solid rgba(250,204,21,0.35);background:linear-gradient(145deg,#111318,#090a0d);">
      <div style="font-size:16px;font-weight:700;color:#fde68a;letter-spacing:0.06em;">THE SECRET</div>
      <div class="v6-sh" style="position:absolute;top:0;left:-60%;width:45%;height:100%;background:linear-gradient(90deg,transparent,rgba(255,255,255,0.4),transparent);transform:skewX(-25deg);"></div>
    </div>`,
    animate: (el) => {
      const sh = el.querySelector(".v6-sh");
      return gsap.timeline({ repeat: -1, repeatDelay: 0.6 })
        .fromTo(sh, { left: "-60%" }, { left: "140%", duration: 0.9, ease: "power2.inOut" });
    }
  },
  {
    id: "VIR-07",
    cat: "viral",
    tag: "Ali Abdaal · Clean",
    title: "Ali Abdaal Minimal Side Card",
    desc: "การ์ดสรุปไอเดียมินิมอลโทนครีม-ขาว ลอยข้างตัวผู้พูดพร้อมติ๊กถูกนุ่มๆ สไตล์ Ali Abdaal",
    stageClass: "cream",
    html: `<div class="v7-c" style="width:162px;padding:10px 12px;border-radius:12px;background:#fff;box-shadow:0 8px 20px rgba(0,0,0,0.08);border:1px solid #e5e7eb;">
      <div style="font-size:10px;color:#64748b;">💡 Key Takeaway</div>
      <div style="font-size:12px;font-weight:700;color:#0f172a;margin-top:3px;">โฟกัส 20% ที่ได้ผล 80%</div>
    </div>`,
    animate: (el) => {
      const c = el.querySelector(".v7-c");
      return gsap.timeline({ repeat: -1, yoyo: true, repeatDelay: 0.4 })
        .fromTo(c, { y: 12, opacity: 0.3 }, { y: 0, opacity: 1, duration: 0.6, ease: "power3.out" });
    }
  },
  {
    id: "VIR-08",
    cat: "viral",
    tag: "Reels · Contrast",
    title: "Split-Screen Problem vs Solution",
    desc: "แบ่งครึ่งจอเปรียบเทียบ ปัญหา (แดง ❌) vs ทางออก (เขียว ✅) เคลียร์จบใน 2 วิ",
    stageClass: "",
    html: `<div style="width:170px;height:78px;border-radius:10px;overflow:hidden;display:grid;grid-template-columns:1fr 1fr;border:1px solid #334155;">
      <div class="v8-l" style="background:#7f1d1d;color:#fecaca;display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:700;">❌ แบบเดิม</div>
      <div class="v8-r" style="background:#14532d;color:#bbf7d0;display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:700;">✅ ใช้ตัวนี้</div>
    </div>`,
    animate: (el) => {
      const l = el.querySelector(".v8-l");
      const r = el.querySelector(".v8-r");
      return gsap.timeline({ repeat: -1, repeatDelay: 0.5 })
        .fromTo(l, { x: -30, opacity: 0 }, { x: 0, opacity: 1, duration: 0.35 })
        .fromTo(r, { x: 30, opacity: 0 }, { x: 0, opacity: 1, duration: 0.35 }, "-=0.15");
    }
  },
  {
    id: "VIR-09",
    cat: "viral",
    tag: "TikTok · Reply",
    title: "Viral Comment Reply Bubble",
    desc: "สติกเกอร์ตอบคอมเมนต์ TikTok เด้งมุมบนซ้าย ตอบคำถามคนดูให้คลิปดูออร์แกนิกไม่เหมือนโฆษณา",
    stageClass: "cam-bg",
    html: `<div class="v9-b" style="width:170px;background:#fff;color:#111;border-radius:12px;padding:8px 10px;box-shadow:0 8px 20px rgba(0,0,0,0.3);">
      <div style="font-size:9px;color:#64748b;">ตอบกลับความคิดเห็นของ @ploy.nk</div>
      <div style="font-size:11px;font-weight:700;margin-top:2px;">ขอพิกัดหน่อยค่า หาไม่เจอ 🥺</div>
    </div>`,
    animate: (el) => {
      const b = el.querySelector(".v9-b");
      return gsap.timeline({ repeat: -1, repeatDelay: 0.6 })
        .fromTo(b, { scale: 0.6, rotation: -6, opacity: 0 }, { scale: 1, rotation: -1.5, opacity: 1, duration: 0.45, ease: "back.out(1.8)" });
    }
  },
  {
    id: "VIR-10",
    cat: "viral",
    tag: "Podcast · Audio",
    title: "Podcast Mic Waveform Quote",
    desc: "แถบคลื่นเสียงพอดแคสต์ขยับตามจังหวะพูด เหมาะกับคลิปเล่าเรื่อง แชร์ข้อคิด หรือตัดไฮไลต์สัมภาษณ์",
    stageClass: "",
    html: `<div style="display:flex;align-items:center;gap:4px;height:44px;">
      ${Array.from({ length: 11 }).map((_, i) => `<div class="v10-bar" style="width:6px;height:${12 + (i % 4) * 7}px;border-radius:99px;background:#f25c2a;"></div>`).join("")}
    </div>`,
    animate: (el) => {
      const bars = el.querySelectorAll(".v10-bar");
      return gsap.timeline({ repeat: -1, yoyo: true })
        .to(bars, { scaleY: 2.2, stagger: { amount: 0.4, from: "random" }, duration: 0.28, ease: "sine.inOut" });
    }
  },
  {
    id: "VIR-11",
    cat: "viral",
    tag: "Retention · Bar",
    title: "Wait For It Retention Bar",
    desc: "แถบ Progress Bar ด้านบนวิ่งเร่งจังหวะพร้อมข้อความ 'รอดูตอนจบ!' กระตุ้นให้คนดูจบคลิป",
    stageClass: "",
    html: `<div style="width:175px;display:flex;flex-direction:column;gap:6px;align-items:center;">
      <div style="font-size:11px;color:#facc15;font-weight:700;">⏳ รอดูผลลัพธ์ตอนท้าย...</div>
      <div style="width:100%;height:8px;border-radius:99px;background:#1e293b;overflow:hidden;"><div class="v11-f" style="width:0%;height:100%;background:linear-gradient(90deg,#f25c2a,#facc15,#4ade80);"></div></div>
    </div>`,
    animate: (el) => {
      const f = el.querySelector(".v11-f");
      return gsap.timeline({ repeat: -1, repeatDelay: 0.3 })
        .to(f, { width: "100%", duration: 1.6, ease: "power1.inOut" });
    }
  },
  {
    id: "VIR-12",
    cat: "viral",
    tag: "Algorithm · Loop",
    title: "Seamless Infinite Loop Bridge",
    desc: "เชื่อมต่อประโยคจบเข้ากับประโยคเปิดแบบไร้รอยต่อ ให้คนดูวนซ้ำ 2 รอบโดยไม่รู้ตัว เพิ่ม Watch Time",
    stageClass: "",
    html: `<div style="display:flex;align-items:center;gap:8px;">
      <div class="v12-ic" style="font-size:24px;">♾️</div>
      <div style="font-size:12px;color:#e2e8f0;font-weight:700;">จบเนียนวนเปิดใหม่</div>
    </div>`,
    animate: (el) => {
      const ic = el.querySelector(".v12-ic");
      return gsap.timeline({ repeat: -1 })
        .to(ic, { rotation: 360, duration: 1.8, ease: "none" });
    }
  },
  {
    id: "VIR-13",
    cat: "viral",
    tag: "TikTok · React",
    title: "Green-Screen React PiP Frame",
    desc: "กรอบหน้าผู้พูดมุมล่าง + ลูกศรชี้ไปที่ภาพหลักฐานหรือหน้าเว็บด้านหลัง สไตล์รีแอคข่าว/รีวิว",
    stageClass: "cam-bg",
    html: `<div style="position:relative;width:165px;height:86px;border-radius:10px;background:#0f172a;border:1px solid #334155;padding:8px;">
      <div style="font-size:10px;color:#94a3b8;">📰 ภาพหลักฐาน / หน้าเว็บ</div>
      <div class="v13-pip" style="position:absolute;bottom:6px;left:8px;width:42px;height:42px;border-radius:50%;background:#f25c2a;border:2px solid #fff;display:flex;align-items:center;justify-content:center;font-size:18px;">🗣️</div>
      <div class="v13-ar" style="position:absolute;top:24px;right:18px;font-size:18px;">↗️</div>
    </div>`,
    animate: (el) => {
      const ar = el.querySelector(".v13-ar");
      return gsap.timeline({ repeat: -1, yoyo: true })
        .to(ar, { x: 6, y: -6, scale: 1.15, duration: 0.45, ease: "sine.inOut" });
    }
  },
  {
    id: "VIR-14",
    cat: "viral",
    tag: "Search · Hook",
    title: "Search Bar Auto-Type Hook",
    desc: "ช่องค้นหา Google/TikTok พิมพ์คำถามทีละตัวแล้วกดแว่นขยาย เปิดคลิปแนวแก้ปัญหาได้ดีมาก",
    stageClass: "cream",
    html: `<div style="width:176px;height:36px;border-radius:99px;background:#fff;border:1px solid #cbd5e1;padding:0 12px;display:flex;align-items:center;justify-content:space-between;box-shadow:0 6px 16px rgba(0,0,0,0.08);">
      <span class="v14-tx" style="font-size:11px;color:#0f172a;font-weight:700;overflow:hidden;white-space:nowrap;width:0;">วิธีแก้ผิวโทรม...</span>
      <span class="v14-ic" style="font-size:13px;">🔍</span>
    </div>`,
    animate: (el) => {
      const tx = el.querySelector(".v14-tx");
      const ic = el.querySelector(".v14-ic");
      return gsap.timeline({ repeat: -1, repeatDelay: 0.5 })
        .to(tx, { width: "120px", duration: 1.0, ease: "steps(12)" })
        .to(ic, { scale: 1.35, duration: 0.18, yoyo: true, repeat: 1 });
    }
  },
  {
    id: "VIR-15",
    cat: "viral",
    tag: "Music · Aesthetic",
    title: "Spotify / Apple Lyrics Card",
    desc: "การ์ดเนื้อเพลงพื้นกระจกเบลอ ตัวหนังสือเรืองแสงไล่บรรทัด เหมาะกับคลิปไวบ์ดี/ไลฟ์สไตล์",
    stageClass: "",
    html: `<div style="width:170px;padding:10px 12px;border-radius:14px;background:linear-gradient(135deg,#1e1b4b,#312e81);border:1px solid rgba(255,255,255,0.16);">
      <div style="font-size:10px;color:rgba(255,255,255,0.45);">เคยเป็นมั้ยที่ซื้อมาแล้ว</div>
      <div class="v15-l" style="font-size:13px;font-weight:700;color:#fff;margin-top:3px;">แต่ตัวนี้คือจบจริง ✨</div>
    </div>`,
    animate: (el) => {
      const l = el.querySelector(".v15-l");
      return gsap.timeline({ repeat: -1, yoyo: true })
        .fromTo(l, { opacity: 0.5, x: -4 }, { opacity: 1, x: 0, textShadow: "0 0 12px rgba(255,255,255,0.6)", duration: 0.7 });
    }
  },
  {
    id: "VIR-16",
    cat: "viral",
    tag: "IG Story · Poll",
    title: "Instagram Emoji Slider Sticker",
    desc: "แถบสไลเดอร์อีโมจิไฟลุกเลื่อนเต็ม 100% สร้างความรู้สึกร่วมแบบ IG Stories",
    stageClass: "cream",
    html: `<div style="width:168px;padding:10px 12px;border-radius:14px;background:#fff;box-shadow:0 8px 20px rgba(0,0,0,0.1);text-align:center;">
      <div style="font-size:11px;font-weight:700;color:#111;margin-bottom:8px;">คุ้มแค่ไหนให้คะแนนเลย!</div>
      <div style="height:6px;background:#e2e8f0;border-radius:99px;position:relative;"><div class="v16-em" style="position:absolute;top:-10px;left:5%;font-size:18px;">🔥</div></div>
    </div>`,
    animate: (el) => {
      const em = el.querySelector(".v16-em");
      return gsap.timeline({ repeat: -1, repeatDelay: 0.5 })
        .to(em, { left: "82%", scale: 1.35, duration: 0.85, ease: "power2.out" })
        .to(em, { scale: 1, duration: 0.2 });
    }
  },
  {
    id: "VIR-17",
    cat: "viral",
    tag: "News · Chyron",
    title: "Breaking News LIVE Ticker",
    desc: "แถบข่าวด่วนสีแดงพร้อมป้าย LIVE กะพริบและตัววิ่งด้านล่าง ใช้เปิดข่าวอัปเดต/โปรแรง",
    stageClass: "",
    html: `<div style="width:186px;border-radius:8px;overflow:hidden;border:1px solid #ef4444;">
      <div style="background:#dc2626;color:#fff;font-size:10px;font-weight:800;padding:4px 8px;display:flex;align-items:center;gap:6px;"><span class="v17-dot" style="width:7px;height:7px;border-radius:50%;background:#fff;"></span>BREAKING NEWS</div>
      <div style="background:#111;color:#facc15;font-size:11px;padding:5px 8px;white-space:nowrap;overflow:hidden;"><div class="v17-m">🔥 ราคาลดแรงสุดในรอบปี • ของใกล้หมดแล้ว!</div></div>
    </div>`,
    animate: (el) => {
      const d = el.querySelector(".v17-dot");
      const m = el.querySelector(".v17-m");
      return gsap.timeline({ repeat: -1 })
        .to(d, { opacity: 0.2, duration: 0.35, yoyo: true, repeat: 5 }, 0)
        .fromTo(m, { x: 120 }, { x: -190, duration: 2.4, ease: "none" }, 0);
    }
  },
  {
    id: "VIR-18",
    cat: "viral",
    tag: "Cinema · POV",
    title: "POV Cinema Letterbox Bars",
    desc: "แถบดำภาพยนตร์บีบเข้าบน-ล่างพร้อมข้อความ POV: กลางจอ เพิ่มอารมณ์เล่าเรื่องแบบหนัง",
    stageClass: "cam-bg",
    html: `<div style="position:relative;width:100%;height:100%;display:flex;align-items:center;justify-content:center;">
      <div class="v18-t" style="position:absolute;top:0;left:0;right:0;height:0;background:#000;"></div>
      <div class="v18-b" style="position:absolute;bottom:0;left:0;right:0;height:0;background:#000;"></div>
      <div style="font-size:14px;font-weight:700;color:#fff;letter-spacing:0.04em;">POV: เจอของดีที่ไม่ต้องจ่ายแพง</div>
    </div>`,
    animate: (el) => {
      const t = el.querySelector(".v18-t");
      const b = el.querySelector(".v18-b");
      return gsap.timeline({ repeat: -1, yoyo: true, repeatDelay: 0.5 })
        .to([t, b], { height: 34, duration: 0.65, ease: "power3.inOut" });
    }
  },
  {
    id: "VIR-19",
    cat: "viral",
    tag: "Hook · Timer",
    title: "3-2-1 Punchy Countdown",
    desc: "นับถอยหลัง 3 → 2 → 1 กระแทกซูมทีละตัว เร่งจังหวะก่อนเฉลยหรือก่อนโชว์ Before/After",
    stageClass: "",
    html: `<div class="v19-n" style="font-size:44px;font-weight:900;color:#facc15;text-shadow:0 0 20px rgba(250,204,21,0.45);">3</div>`,
    animate: (el) => {
      const n = el.querySelector(".v19-n");
      const tl = gsap.timeline({ repeat: -1, repeatDelay: 0.3 });
      ["3", "2", "1"].forEach((txt) => {
        tl.call(() => { n.textContent = txt; })
          .fromTo(n, { scale: 2.1, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.32, ease: "power3.out" })
          .to(n, { opacity: 0, scale: 0.7, duration: 0.16, delay: 0.15 });
      });
      return tl;
    }
  },
  {
    id: "VIR-20",
    cat: "viral",
    tag: "Hook · Focus",
    title: "Red Circle Conspiracy Pointer",
    desc: "วงกลมสีแดงวาดมือ + ลูกศรเด้งชี้จุดลับในภาพ ดึงสายตาคนดูไปที่จุดสำคัญทันที",
    stageClass: "cream",
    html: `<div style="position:relative;display:flex;align-items:center;justify-content:center;">
      <div style="font-size:13px;font-weight:700;color:#111;padding:6px 14px;">จุดสังเกตตรงนี้!</div>
      <svg style="position:absolute;width:134px;height:52px;overflow:visible;" viewBox="0 0 134 52">
        <ellipse class="v20-c" cx="67" cy="26" rx="62" ry="20" fill="none" stroke="#ef4444" stroke-width="3.5" stroke-dasharray="280" stroke-dashoffset="280"/>
      </svg>
    </div>`,
    animate: (el) => {
      const c = el.querySelector(".v20-c");
      return gsap.timeline({ repeat: -1, repeatDelay: 0.6 })
        .to(c, { strokeDashoffset: 0, duration: 0.65, ease: "power2.out" });
    }
  },

  // =========================================================================
  // 3. SHOPEE / AFFILIATE CONVERSION (16 styles: SHOP-01 .. SHOP-16)
  // =========================================================================
  {
    id: "SHOP-01",
    cat: "shop",
    tag: "Shopee · Urgency",
    title: "Shopee Flash Sale Countdown",
    desc: "ป้าย Flash Sale สีส้ม Shopee พร้อมนาฬิกานับถอยหลัง + ไอคอนสายฟ้า กระตุ้นให้รีบกด",
    stageClass: "",
    html: `<div style="padding:10px 14px;border-radius:12px;background:linear-gradient(135deg,#ee4d2d,#ff7337);color:#fff;display:flex;align-items:center;gap:8px;box-shadow:0 10px 24px rgba(238,77,45,0.4);">
      <span class="s1-bolt" style="font-size:18px;">⚡</span>
      <div><div style="font-size:9px;opacity:0.9;">FLASH SALE</div><div style="font-size:14px;font-weight:800;font-family:monospace;">00:14:59</div></div>
    </div>`,
    animate: (el) => {
      const b = el.querySelector(".s1-bolt");
      return gsap.timeline({ repeat: -1 })
        .to(b, { scale: 1.35, rotation: 10, duration: 0.25, yoyo: true, repeat: 3 });
    }
  },
  {
    id: "SHOP-02",
    cat: "shop",
    tag: "Shopee · CTA",
    title: "Orange Basket Tap CTA",
    desc: "ปุ่มตะกร้าส้มเด้งพร้อมนิ้วมือกดย้ำๆ ปิดการขายท้ายคลิป Shopee / TikTok Shop",
    stageClass: "",
    html: `<div style="position:relative;">
      <div class="s2-btn" style="padding:10px 18px;border-radius:12px;background:#ee4d2d;color:#fff;font-size:13px;font-weight:800;box-shadow:0 8px 20px rgba(238,77,45,0.45);">🛒 กดตะกร้าส้มเลย!</div>
      <div class="s2-hand" style="position:absolute;right:-8px;bottom:-14px;font-size:22px;">👆</div>
    </div>`,
    animate: (el) => {
      const btn = el.querySelector(".s2-btn");
      const h = el.querySelector(".s2-hand");
      return gsap.timeline({ repeat: -1, repeatDelay: 0.4 })
        .to(h, { y: -8, scale: 0.9, duration: 0.25 })
        .to(btn, { scale: 0.94, duration: 0.12, yoyo: true, repeat: 1 }, "-=0.08")
        .to(h, { y: 0, scale: 1, duration: 0.3 });
    }
  },
  {
    id: "SHOP-03",
    cat: "shop",
    tag: "Proof · Reviews",
    title: "5-Star Review Avalanche",
    desc: "การ์ดรีวิว 5 ดาวจากผู้ซื้อจริงเด้งซ้อนกัน สร้างความมั่นใจก่อนตัดสินใจซื้อ",
    stageClass: "cream",
    html: `<div style="display:flex;flex-direction:column;gap:5px;width:170px;">
      <div class="s3-r" style="padding:6px 9px;border-radius:8px;background:#fff;border:1px solid #e2e8f0;font-size:10px;color:#111;">⭐⭐⭐⭐⭐ “ซื้อซ้ำรอบ 3 แล้ว!”</div>
      <div class="s3-r" style="padding:6px 9px;border-radius:8px;background:#fff;border:1px solid #e2e8f0;font-size:10px;color:#111;">⭐⭐⭐⭐⭐ “ตรงปก ส่งไวมาก”</div>
    </div>`,
    animate: (el) => {
      const rs = el.querySelectorAll(".s3-r");
      return gsap.timeline({ repeat: -1, repeatDelay: 0.6 })
        .fromTo(rs, { y: 14, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.25, duration: 0.38, ease: "back.out(1.6)" });
    }
  },
  {
    id: "SHOP-04",
    cat: "shop",
    tag: "Proof · Counter",
    title: "Sold 40K+ Odometer Counter",
    desc: "ตัวเลขยอดขายวิ่งขึ้นเร็วๆ (42,890+ ชิ้นขายแล้ว) ใช้โชว์ Social Proof สินค้าขายดี",
    stageClass: "",
    html: `<div style="text-align:center;">
      <div class="s4-n" style="font-size:26px;font-weight:900;color:#facc15;">0+</div>
      <div style="font-size:11px;color:#cbd5e1;">ชิ้นขายแล้วบน Shopee 🔥</div>
    </div>`,
    animate: (el) => {
      const n = el.querySelector(".s4-n");
      const o = { v: 0 };
      return gsap.timeline({ repeat: -1, repeatDelay: 0.8 })
        .to(o, { v: 42890, duration: 1.2, ease: "power2.out", onUpdate: () => { n.textContent = Math.round(o.v).toLocaleString() + "+"; } });
    }
  },
  {
    id: "SHOP-05",
    cat: "shop",
    tag: "Demo · Compare",
    title: "Before / After Slider Wipe",
    desc: "เส้นแบ่งสไลด์ซ้าย-ขวาโชว์ความต่าง ก่อนใช้ vs หลังใช้ เหมาะกับสกินแคร์/ทำความสะอาด",
    stageClass: "",
    html: `<div style="position:relative;width:170px;height:74px;border-radius:10px;overflow:hidden;border:1px solid #334155;">
      <div style="position:absolute;inset:0;background:#1e293b;display:flex;align-items:center;justify-content:flex-end;padding-right:12px;font-size:11px;color:#4ade80;font-weight:700;">AFTER ✨</div>
      <div class="s5-bf" style="position:absolute;inset:0;width:50%;background:#475569;overflow:hidden;display:flex;align-items:center;padding-left:12px;font-size:11px;color:#e2e8f0;font-weight:700;border-right:2px solid #facc15;">BEFORE</div>
    </div>`,
    animate: (el) => {
      const bf = el.querySelector(".s5-bf");
      return gsap.timeline({ repeat: -1, yoyo: true })
        .fromTo(bf, { width: "78%" }, { width: "22%", duration: 1.2, ease: "sine.inOut" });
    }
  },
  {
    id: "SHOP-06",
    cat: "shop",
    tag: "Deal · Voucher",
    title: "Coupon Voucher Tear-Off",
    desc: "คูปองส่วนลด 50% ขอบปรุเด้งเข้ามาพร้อมป้ายเก็บโค้ด สะดุดตาสายล่าโปร",
    stageClass: "cream",
    html: `<div class="s6-cp" style="display:flex;border-radius:10px;overflow:hidden;box-shadow:0 8px 18px rgba(238,77,45,0.25);">
      <div style="background:#ee4d2d;color:#fff;padding:8px 12px;font-size:14px;font-weight:900;border-right:2px dashed #fff;">ลด 50%</div>
      <div style="background:#fff;color:#ee4d2d;padding:8px 10px;font-size:11px;font-weight:800;display:flex;align-items:center;">เก็บโค้ด</div>
    </div>`,
    animate: (el) => {
      const cp = el.querySelector(".s6-cp");
      return gsap.timeline({ repeat: -1, repeatDelay: 0.5 })
        .fromTo(cp, { scale: 0.7, rotation: -8 }, { scale: 1.05, rotation: 0, duration: 0.5, ease: "back.out(2)" });
    }
  },
  {
    id: "SHOP-07",
    cat: "shop",
    tag: "Spec · Callout",
    title: "X-Ray Product Spec Pointers",
    desc: "เส้นประชี้บอกสเปกสินค้า 3 จุดรอบตัวสินค้า (เช่น กันน้ำ / แบตอึด / น้ำหนักเบา)",
    stageClass: "",
    html: `<div style="position:relative;width:185px;height:80px;display:flex;align-items:center;justify-content:center;">
      <div style="width:42px;height:42px;border-radius:12px;background:#334155;display:flex;align-items:center;justify-content:center;font-size:20px;">🎧</div>
      <div class="s7-t" style="position:absolute;top:2px;left:0;font-size:9px;padding:3px 6px;border-radius:6px;background:#1e293b;border:1px solid #38bdf8;color:#38bdf8;">ANC 45dB</div>
      <div class="s7-t" style="position:absolute;bottom:2px;right:0;font-size:9px;padding:3px 6px;border-radius:6px;background:#1e293b;border:1px solid #4ade80;color:#4ade80;">แบต 40 ชม.</div>
    </div>`,
    animate: (el) => {
      const ts = el.querySelectorAll(".s7-t");
      return gsap.timeline({ repeat: -1, repeatDelay: 0.5 })
        .fromTo(ts, { scale: 0.6, opacity: 0 }, { scale: 1, opacity: 1, stagger: 0.22, duration: 0.35, ease: "back.out(1.8)" });
    }
  },
  {
    id: "SHOP-08",
    cat: "shop",
    tag: "Variant · Swatch",
    title: "Color Variant Swatch Picker",
    desc: "โชว์ตัวเลือกสี/รุ่นสินค้า 4 สี พร้อมวงแหวนไฮไลต์สลับเลือกทีละสี",
    stageClass: "cream",
    html: `<div style="display:flex;gap:10px;align-items:center;">
      <div class="s8-c" style="width:24px;height:24px;border-radius:50%;background:#111;border:2px solid transparent;"></div>
      <div class="s8-c" style="width:24px;height:24px;border-radius:50%;background:#f43f5e;border:2px solid transparent;"></div>
      <div class="s8-c" style="width:24px;height:24px;border-radius:50%;background:#38bdf8;border:2px solid transparent;"></div>
      <div class="s8-c" style="width:24px;height:24px;border-radius:50%;background:#facc15;border:2px solid transparent;"></div>
    </div>`,
    animate: (el) => {
      const cs = el.querySelectorAll(".s8-c");
      const tl = gsap.timeline({ repeat: -1 });
      cs.forEach((c) => {
        tl.to(c, { scale: 1.32, boxShadow: "0 0 0 3px #ee4d2d", duration: 0.25 })
          .to(c, { scale: 1, boxShadow: "none", duration: 0.2, delay: 0.2 });
      });
      return tl;
    }
  },
  {
    id: "SHOP-09",
    cat: "shop",
    tag: "Price · Shock",
    title: "Price Slash Shock Explosion",
    desc: "ขีดฆ่าราคาเต็มสีแดง แล้วระเบิดราคาโปรสีเหลืองเด้งขึ้นมาตรงกลางจอ",
    stageClass: "",
    html: `<div style="display:flex;align-items:center;gap:10px;">
      <div style="position:relative;font-size:15px;color:#94a3b8;">฿1,290<div class="s9-sl" style="position:absolute;top:50%;left:0;width:0%;height:2.5px;background:#ef4444;"></div></div>
      <div class="s9-pr" style="font-size:24px;font-weight:900;color:#facc15;">฿299!</div>
    </div>`,
    animate: (el) => {
      const sl = el.querySelector(".s9-sl");
      const pr = el.querySelector(".s9-pr");
      return gsap.timeline({ repeat: -1, repeatDelay: 0.6 })
        .to(sl, { width: "100%", duration: 0.35 })
        .fromTo(pr, { scale: 0.3, opacity: 0 }, { scale: 1.15, opacity: 1, duration: 0.4, ease: "back.out(2.2)" })
        .to(pr, { scale: 1, duration: 0.2 });
    }
  },
  {
    id: "SHOP-10",
    cat: "shop",
    tag: "Delivery · Fast",
    title: "Free Shipping Express Truck",
    desc: "รถส่งด่วนวิ่งผ่านหน้าจอพร้อมป้าย 'ส่งฟรีขั้นต่ำ ฿0' ช่วยลดความลังเลเรื่องค่าส่ง",
    stageClass: "green",
    html: `<div style="display:flex;align-items:center;gap:8px;background:rgba(0,0,0,0.28);padding:7px 14px;border-radius:99px;color:#fff;font-size:12px;font-weight:700;">
      <span class="s10-tr" style="display:inline-block;font-size:18px;">🚚</span><span>ส่งฟรี ฿0 · ส่งไว 1 วัน</span>
    </div>`,
    animate: (el) => {
      const tr = el.querySelector(".s10-tr");
      return gsap.timeline({ repeat: -1 })
        .fromTo(tr, { x: -12 }, { x: 6, duration: 0.5, ease: "power2.out" })
        .to(tr, { x: -12, duration: 0.5, ease: "power2.in" });
    }
  },
  {
    id: "SHOP-11",
    cat: "shop",
    tag: "Macro · Texture",
    title: "Ingredient / Material Loupe",
    desc: "แว่นขยายวงกลมส่องซูมเนื้อครีม/เนื้อผ้า/วัสดุระดับมาโคร ให้เห็นคุณภาพสินค้าชัดๆ",
    stageClass: "cream",
    html: `<div class="s11-l" style="width:68px;height:68px;border-radius:50%;border:4px solid #0f172a;background:radial-gradient(circle at 35% 35%,#fff,#fde68a,#f59e0b);display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:800;color:#111;box-shadow:0 10px 22px rgba(0,0,0,0.18);">20x ZOOM</div>`,
    animate: (el) => {
      const l = el.querySelector(".s11-l");
      return gsap.timeline({ repeat: -1, yoyo: true })
        .to(l, { scale: 1.16, x: 10, duration: 0.9, ease: "sine.inOut" });
    }
  },
  {
    id: "SHOP-12",
    cat: "shop",
    tag: "Compare · Table",
    title: "Us vs Competitor Check Table",
    desc: "ตารางเทียบแบรนด์เรา (✅ ครบทุกข้อ) กับของทั่วไป (❌) เด้งทีละแถวปิดข้อโต้แย้ง",
    stageClass: "",
    html: `<div style="width:170px;font-size:10px;display:flex;flex-direction:column;gap:4px;">
      <div class="s12-r" style="display:flex;justify-content:space-between;background:#1e293b;padding:5px 8px;border-radius:6px;"><span>รับประกัน 1 ปี</span><span>✅ | ❌</span></div>
      <div class="s12-r" style="display:flex;justify-content:space-between;background:#1e293b;padding:5px 8px;border-radius:6px;"><span>ราคาหลักร้อย</span><span>✅ | ❌</span></div>
    </div>`,
    animate: (el) => {
      const rs = el.querySelectorAll(".s12-r");
      return gsap.timeline({ repeat: -1, repeatDelay: 0.6 })
        .fromTo(rs, { x: -16, opacity: 0 }, { x: 0, opacity: 1, stagger: 0.25, duration: 0.35 });
    }
  },
  {
    id: "SHOP-13",
    cat: "shop",
    tag: "FOMO · Scarcity",
    title: "Stock Running Low Alert Bar",
    desc: "แถบแดงกะพริบเตือน 'เหลือ 7 ชิ้นสุดท้าย!' กระตุ้น FOMO ให้คนดูรีบตัดสินใจ",
    stageClass: "",
    html: `<div class="s13-a" style="padding:8px 14px;border-radius:99px;background:rgba(239,68,68,0.2);border:1.5px solid #ef4444;color:#fca5a5;font-size:12px;font-weight:800;">🔥 เหลือ 7 ชิ้นสุดท้าย!</div>`,
    animate: (el) => {
      const a = el.querySelector(".s13-a");
      return gsap.timeline({ repeat: -1, yoyo: true })
        .to(a, { scale: 1.08, boxShadow: "0 0 18px rgba(239,68,68,0.55)", duration: 0.5 });
    }
  },
  {
    id: "SHOP-14",
    cat: "shop",
    tag: "Unbox · List",
    title: "What's In The Box Checklist",
    desc: "เช็กลิสต์ของแถมในกล่องเด้งติ๊กถูกทีละชิ้น โชว์ความคุ้มค่าตอนแกะกล่อง",
    stageClass: "cream",
    html: `<div style="display:flex;flex-direction:column;gap:4px;font-size:11px;color:#0f172a;font-weight:700;">
      <div class="s14-i">✅ ตัวเครื่องหลัก</div>
      <div class="s14-i">✅ สายชาร์จ Type-C</div>
      <div class="s14-i">✅ แถมฟรีเคสกันกระแทก</div>
    </div>`,
    animate: (el) => {
      const is = el.querySelectorAll(".s14-i");
      return gsap.timeline({ repeat: -1, repeatDelay: 0.6 })
        .fromTo(is, { x: -12, opacity: 0 }, { x: 0, opacity: 1, stagger: 0.22, duration: 0.3 });
    }
  },
  {
    id: "SHOP-15",
    cat: "shop",
    tag: "Trust · Official",
    title: "Shopee Mall Official Shield",
    desc: "โล่รับรองของแท้ 100% พร้อมแสงสะท้อนวิ่งผ่าน เพิ่มความน่าเชื่อถือให้สินค้าแบรนด์",
    stageClass: "",
    html: `<div class="s15-sh" style="padding:9px 14px;border-radius:12px;background:linear-gradient(135deg,#b91c1c,#ef4444);color:#fff;font-size:12px;font-weight:800;border:1px solid #fca5a5;">🛡️ Mall แท้ 100%</div>`,
    animate: (el) => {
      const sh = el.querySelector(".s15-sh");
      return gsap.timeline({ repeat: -1, yoyo: true })
        .to(sh, { scale: 1.07, boxShadow: "0 0 20px rgba(239,68,68,0.55)", duration: 0.7 });
    }
  },
  {
    id: "SHOP-16",
    cat: "shop",
    tag: "Promo · Stamp",
    title: "Buy 1 Get 1 Rubber Stamp",
    desc: "ตราปั๊มยางขนาดใหญ่กระแทกลงกลางจอ 'ซื้อ 1 แถม 1' พร้อมแรงสั่นสะเทือนสะใจ",
    stageClass: "cream",
    html: `<div class="s16-st" style="padding:6px 14px;border:3px solid #dc2626;border-radius:8px;color:#dc2626;font-size:16px;font-weight:900;transform:rotate(-8deg);">ซื้อ 1 แถม 1</div>`,
    animate: (el) => {
      const st = el.querySelector(".s16-st");
      return gsap.timeline({ repeat: -1, repeatDelay: 0.7 })
        .fromTo(st, { scale: 2.3, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.26, ease: "power4.out" });
    }
  },

  // =========================================================================
  // 4. DOCUMENTARY & EDITORIAL — VOX / JOHNNY HARRIS / MAGNATES (16 styles: DOC-01 .. DOC-16)
  // =========================================================================
  {
    id: "DOC-01",
    cat: "doc",
    tag: "Johnny Harris · Map",
    title: "Johnny Harris Vector Map Route",
    desc: "เส้นทางประบนแผนที่มืดพร้อมหมุดปักพิกัดเคลื่อนที่ สไตล์สารคดีสืบสวน Johnny Harris",
    stageClass: "",
    html: `<svg width="175" height="80" viewBox="0 0 175 80">
      <rect width="175" height="80" rx="8" fill="#131b2b"/>
      <path class="d1-r" d="M22 60 Q 88 10, 152 34" fill="none" stroke="#facc15" stroke-width="2.5" stroke-dasharray="6 4"/>
      <circle cx="22" cy="60" r="4" fill="#38bdf8"/>
      <circle class="d1-p" cx="152" cy="34" r="5" fill="#ef4444"/>
    </svg>`,
    animate: (el) => {
      const r = el.querySelector(".d1-r");
      const p = el.querySelector(".d1-p");
      return gsap.timeline({ repeat: -1 })
        .to(r, { strokeDashoffset: -40, duration: 1.2, ease: "none" }, 0)
        .to(p, { scale: 1.45, transformOrigin: "center", duration: 0.6, yoyo: true, repeat: 1 }, 0);
    }
  },
  {
    id: "DOC-02",
    cat: "doc",
    tag: "MagnatesMedia · 3D",
    title: "MagnatesMedia 3D Photo Parallax",
    desc: "แยกเลเยอร์ภาพถ่ายเก่า + ฉากหลังเลื่อนคนละความเร็วสร้างมิติ 3D สไตล์ MagnatesMedia",
    stageClass: "",
    html: `<div style="position:relative;width:160px;height:82px;border-radius:10px;background:linear-gradient(135deg,#292524,#1c1917);overflow:hidden;border:1px solid #44403c;">
      <div class="d2-bg" style="position:absolute;inset:-8px;font-size:44px;opacity:0.18;display:flex;align-items:center;justify-content:center;">🏛️</div>
      <div class="d2-fg" style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:700;color:#fde68a;">EMPIRE RISE</div>
    </div>`,
    animate: (el) => {
      const bg = el.querySelector(".d2-bg");
      const fg = el.querySelector(".d2-fg");
      return gsap.timeline({ repeat: -1, yoyo: true })
        .to(bg, { scale: 1.15, x: -8, duration: 1.8, ease: "sine.inOut" }, 0)
        .to(fg, { scale: 1.06, x: 8, duration: 1.8, ease: "sine.inOut" }, 0);
    }
  },
  {
    id: "DOC-03",
    cat: "doc",
    tag: "Vox · Article",
    title: "Vox Article Highlighter Zoom",
    desc: "ซูมเข้าหน้าบทความข่าวพร้อมปากกาไฮไลต์สีเหลืองปาดทับประโยคเด็ด สไตล์ Vox Explainer",
    stageClass: "cream",
    html: `<div style="width:170px;background:#fff;padding:10px;border-radius:8px;box-shadow:0 6px 16px rgba(0,0,0,0.08);font-size:10px;color:#334155;line-height:1.6;">
      งานวิจัยชี้ว่า <span style="position:relative;display:inline-block;font-weight:800;color:#111;"><span class="d3-hl" style="position:absolute;inset:0;background:#facc15;z-index:0;transform-origin:left;transform:scaleX(0);"></span><span style="position:relative;z-index:1;">ลดต้นทุนได้ 3 เท่า</span></span> ภายใน 30 วัน
    </div>`,
    animate: (el) => {
      const hl = el.querySelector(".d3-hl");
      return gsap.timeline({ repeat: -1, repeatDelay: 0.7 })
        .to(hl, { scaleX: 1, duration: 0.7, ease: "power2.out" });
    }
  },
  {
    id: "DOC-04",
    cat: "doc",
    tag: "Mystery · File",
    title: "Redacted Classified Reveal",
    desc: "แถบดำเซ็นเซอร์เอกสารลับค่อยๆ เลื่อนเปิดเผยคำสำคัญ เหมาะกับคอนเทนต์ความลับ/เบื้องหลัง",
    stageClass: "cream",
    html: `<div style="position:relative;padding:6px 12px;background:#fff;border:1px solid #cbd5e1;font-family:monospace;font-size:13px;font-weight:800;color:#111;">
      TOP SECRET
      <div class="d4-bar" style="position:absolute;inset:2px;background:#111;transform-origin:right;"></div>
    </div>`,
    animate: (el) => {
      const b = el.querySelector(".d4-bar");
      return gsap.timeline({ repeat: -1, yoyo: true, repeatDelay: 0.6 })
        .to(b, { scaleX: 0, duration: 0.7, ease: "power3.inOut" });
    }
  },
  {
    id: "DOC-05",
    cat: "doc",
    tag: "Story · Board",
    title: "Crime Board Red Yarn Link",
    desc: "บอร์ดสืบสวนปักหมุดรูป 2 ใบแล้วลากเส้นด้ายสีแดงเชื่อมความสัมพันธ์ระหว่างเหตุการณ์",
    stageClass: "",
    html: `<div style="position:relative;width:170px;height:74px;display:flex;align-items:center;justify-content:space-between;">
      <div style="width:48px;height:52px;background:#f5f2eb;border-radius:4px;transform:rotate(-5deg);display:flex;align-items:center;justify-content:center;font-size:18px;">📌</div>
      <svg style="position:absolute;inset:0;width:100%;height:100%;"><line class="d5-l" x1="34" y1="22" x2="136" y2="50" stroke="#ef4444" stroke-width="2.5" stroke-dasharray="120" stroke-dashoffset="120"/></svg>
      <div style="width:48px;height:52px;background:#f5f2eb;border-radius:4px;transform:rotate(5deg);display:flex;align-items:center;justify-content:center;font-size:18px;">🕵️</div>
    </div>`,
    animate: (el) => {
      const l = el.querySelector(".d5-l");
      return gsap.timeline({ repeat: -1, repeatDelay: 0.5 })
        .to(l, { strokeDashoffset: 0, duration: 0.75, ease: "power2.out" });
    }
  },
  {
    id: "DOC-06",
    cat: "doc",
    tag: "History · Time",
    title: "Historical Timeline Scroller",
    desc: "เส้นเวลาประวัติศาสตร์เลื่อนปี พ.ศ./ค.ศ. (2020 → 2024 → 2026) เล่าวิวัฒนาการสินค้าหรือเรื่องราว",
    stageClass: "",
    html: `<div style="width:175px;overflow:hidden;border-top:2px solid #475569;padding-top:8px;">
      <div class="d6-row" style="display:flex;gap:36px;font-size:13px;font-weight:800;color:#facc15;white-space:nowrap;">
        <span>2020</span><span>2022</span><span>2024</span><span>2026</span>
      </div>
    </div>`,
    animate: (el) => {
      const r = el.querySelector(".d6-row");
      return gsap.timeline({ repeat: -1, yoyo: true })
        .fromTo(r, { x: 20 }, { x: -95, duration: 1.8, ease: "power2.inOut" });
    }
  },
  {
    id: "DOC-07",
    cat: "doc",
    tag: "Kurzgesagt · Flat",
    title: "Kurzgesagt Flat Orbit Graphic",
    desc: "ดาวเคราะห์และวงโคจรสีพาสเทลสดใสสไตล์ Kurzgesagt เหมาะกับคลิปอธิบายวิทยาศาสตร์/เทคโนโลยี",
    stageClass: "",
    html: `<div style="position:relative;width:86px;height:86px;display:flex;align-items:center;justify-content:center;">
      <div style="width:36px;height:36px;border-radius:50%;background:linear-gradient(135deg,#38bdf8,#6366f1);"></div>
      <div class="d7-orb" style="position:absolute;inset:0;border:1.5px dashed rgba(255,255,255,0.28);border-radius:50%;">
        <div style="position:absolute;top:-5px;left:50%;width:12px;height:12px;border-radius:50%;background:#facc15;"></div>
      </div>
    </div>`,
    animate: (el) => {
      const orb = el.querySelector(".d7-orb");
      return gsap.timeline({ repeat: -1 })
        .to(orb, { rotation: 360, duration: 2.6, ease: "none" });
    }
  },
  {
    id: "DOC-08",
    cat: "doc",
    tag: "LEMMiNO · Noir",
    title: "LEMMiNO Minimal Chapter Card",
    desc: "หน้าคั่นบทสารคดีโทนมืดเรียบหรู CHAPTER 01 พร้อมเส้นทองบางๆ ยืดออกอย่างสุขุม",
    stageClass: "",
    html: `<div style="text-align:center;">
      <div style="font-size:10px;letter-spacing:0.25em;color:#94a3b8;">CHAPTER 01</div>
      <div class="d8-l" style="width:0px;height:1.5px;background:#facc15;margin:6px auto;"></div>
      <div style="font-size:15px;font-weight:700;color:#fff;">จุดเริ่มต้นของเรื่องทั้งหมด</div>
    </div>`,
    animate: (el) => {
      const l = el.querySelector(".d8-l");
      return gsap.timeline({ repeat: -1, yoyo: true, repeatDelay: 0.5 })
        .to(l, { width: 110, duration: 0.9, ease: "power3.inOut" });
    }
  },
  {
    id: "DOC-09",
    cat: "doc",
    tag: "Finance · Chart",
    title: "Stock Chart Pump / Crash Line",
    desc: "กราฟหุ้น/ยอดขายพุ่งขึ้นเขียวพร้อมป้าย +240% เหมาะกับคลิปการเงิน เศรษฐกิจ หรือรีวิวผลลัพธ์",
    stageClass: "",
    html: `<div style="display:flex;align-items:center;gap:8px;">
      <svg width="110" height="54" viewBox="0 0 110 54"><polyline class="d9-p" points="6,46 30,36 52,40 78,18 104,8" fill="none" stroke="#4ade80" stroke-width="3" stroke-dasharray="140" stroke-dashoffset="140"/></svg>
      <div style="font-size:13px;font-weight:800;color:#4ade80;">+240%</div>
    </div>`,
    animate: (el) => {
      const p = el.querySelector(".d9-p");
      return gsap.timeline({ repeat: -1, repeatDelay: 0.5 })
        .to(p, { strokeDashoffset: 0, duration: 0.9, ease: "power2.out" });
    }
  },
  {
    id: "DOC-10",
    cat: "doc",
    tag: "Tech · Blueprint",
    title: "Cyan Technical Blueprint Draw",
    desc: "แบบแปลนวิศวกรรมสีน้ำเงิน-ฟ้าวาดเส้นโครงสร้าง สไตล์อธิบายกลไกสินค้า/เทคโนโลยี",
    stageClass: "",
    html: `<div style="width:166px;height:78px;border-radius:8px;background:#0c2d48;background-image:linear-gradient(rgba(56,189,248,0.18) 1px,transparent 1px),linear-gradient(90deg,rgba(56,189,248,0.18) 1px,transparent 1px);background-size:14px 14px;display:flex;align-items:center;justify-content:center;">
      <div class="d10-b" style="width:86px;height:42px;border:2px dashed #38bdf8;color:#bae6fd;font-size:10px;font-family:monospace;display:flex;align-items:center;justify-content:center;">SPEC 1:1</div>
    </div>`,
    animate: (el) => {
      const b = el.querySelector(".d10-b");
      return gsap.timeline({ repeat: -1, yoyo: true })
        .fromTo(b, { scale: 0.85, opacity: 0.4 }, { scale: 1.04, opacity: 1, duration: 0.8, ease: "power2.inOut" });
    }
  },
  {
    id: "DOC-11",
    cat: "doc",
    tag: "Editorial · Quote",
    title: "Editorial Serif Quote Pull-Card",
    desc: "การ์ดคำคมขนาดใหญ่พร้อมเครื่องหมายอัญประกาศสไตล์นิตยสาร เหมาะยกคำพูดผู้เชี่ยวชาญ",
    stageClass: "cream",
    html: `<div class="d11-q" style="width:168px;padding:10px 12px;border-left:3px solid #f25c2a;background:#fff;color:#111;">
      <div style="font-size:11px;font-weight:700;line-height:1.4;">“รายละเอียดเล็กๆ คือสิ่งที่แยกของดีออกจากของทั่วไป”</div>
    </div>`,
    animate: (el) => {
      const q = el.querySelector(".d11-q");
      return gsap.timeline({ repeat: -1, repeatDelay: 0.7 })
        .fromTo(q, { x: -16, opacity: 0 }, { x: 0, opacity: 1, duration: 0.55, ease: "power3.out" });
    }
  },
  {
    id: "DOC-12",
    cat: "doc",
    tag: "Radar · Scan",
    title: "Satellite Radar Target Lock",
    desc: "จอเรดาร์หมุนสแกนล็อกเป้าหมาย เหมาะกับคลิปสืบสวน ภูมิศาสตร์ หรือสแกนหาปัญหา",
    stageClass: "",
    html: `<div style="position:relative;width:76px;height:76px;border-radius:50%;border:2px solid #22c55e;background:rgba(34,197,94,0.08);overflow:hidden;">
      <div class="d12-sw" style="position:absolute;top:50%;left:50%;width:38px;height:38px;background:linear-gradient(45deg,rgba(34,197,94,0.6),transparent);transform-origin:0 0;"></div>
      <div style="position:absolute;top:22px;right:20px;width:6px;height:6px;border-radius:50%;background:#ef4444;box-shadow:0 0 8px #ef4444;"></div>
    </div>`,
    animate: (el) => {
      const sw = el.querySelector(".d12-sw");
      return gsap.timeline({ repeat: -1 })
        .to(sw, { rotation: 360, duration: 1.8, ease: "none" });
    }
  },
  {
    id: "DOC-13",
    cat: "doc",
    tag: "Film · Burn",
    title: "Archival 8mm Film Burn Flash",
    desc: "แสงฟิล์มไหม้สีส้ม-แดงแบบกล้อง Super 8 ใช้เปลี่ยนซีนสารคดีหรือย้อนอดีตให้มีเสน่ห์",
    stageClass: "",
    html: `<div style="position:relative;width:170px;height:76px;border-radius:10px;background:#111;overflow:hidden;display:flex;align-items:center;justify-content:center;">
      <div class="d13-b" style="position:absolute;inset:0;background:radial-gradient(circle at 70% 40%,#ff5500,#facc15 35%,transparent 75%);opacity:0;"></div>
      <div style="font-size:12px;color:#fff;font-weight:700;">🎞️ SUPER 8 BURN</div>
    </div>`,
    animate: (el) => {
      const b = el.querySelector(".d13-b");
      return gsap.timeline({ repeat: -1, repeatDelay: 0.4 })
        .to(b, { opacity: 0.95, scale: 1.25, duration: 0.25 })
        .to(b, { opacity: 0, scale: 1, duration: 0.45 });
    }
  },
  {
    id: "DOC-14",
    cat: "doc",
    tag: "Explainer · Layers",
    title: "Exploded Cross-Section Stack",
    desc: "แยกชั้นโครงสร้างวัตถุ/ส่วนผสมออกจากกันในแนวตั้ง พร้อมป้ายชื่อแต่ละชั้น",
    stageClass: "cam-bg",
    html: `<div style="display:flex;flex-direction:column;gap:4px;align-items:center;">
      <div class="d14-1" style="width:96px;height:14px;border-radius:6px;background:#38bdf8;"></div>
      <div class="d14-2" style="width:96px;height:14px;border-radius:6px;background:#a855f7;"></div>
      <div class="d14-3" style="width:96px;height:14px;border-radius:6px;background:#f25c2a;"></div>
    </div>`,
    animate: (el) => {
      const l1 = el.querySelector(".d14-1");
      const l3 = el.querySelector(".d14-3");
      return gsap.timeline({ repeat: -1, yoyo: true, repeatDelay: 0.3 })
        .to(l1, { y: -12, duration: 0.6, ease: "power2.inOut" }, 0)
        .to(l3, { y: 12, duration: 0.6, ease: "power2.inOut" }, 0);
    }
  },
  {
    id: "DOC-15",
    cat: "doc",
    tag: "Broadcast · Name",
    title: "Documentary Lower-Third Bar",
    desc: "แถบแนะนำชื่อและตำแหน่งแบบสารคดีระดับสากล สไลด์เปิดจากเส้นแนวตั้งอย่างเนี้ยบ",
    stageClass: "cam-bg",
    html: `<div style="display:flex;align-items:center;gap:8px;overflow:hidden;">
      <div style="width:4px;height:36px;background:#f25c2a;border-radius:2px;"></div>
      <div class="d15-t">
        <div style="font-size:13px;font-weight:800;color:#fff;">ดร. สมชาย วิศวกร</div>
        <div style="font-size:10px;color:#94a3b8;">ผู้เชี่ยวชาญด้านวัสดุศาสตร์</div>
      </div>
    </div>`,
    animate: (el) => {
      const t = el.querySelector(".d15-t");
      return gsap.timeline({ repeat: -1, repeatDelay: 0.8 })
        .fromTo(t, { x: -90, opacity: 0 }, { x: 0, opacity: 1, duration: 0.55, ease: "power3.out" });
    }
  },
  {
    id: "DOC-16",
    cat: "doc",
    tag: "Verdict · Stamp",
    title: "Fact-Check Verdict Stamp",
    desc: "ตราปั๊มสรุปผลตอนจบสารคดี 'จริง 100% / ไม่จริง!' กระแทกชัดจบคลิปแบบมีน้ำหนัก",
    stageClass: "",
    html: `<div class="d16-s" style="padding:7px 16px;border:3px solid #4ade80;border-radius:8px;color:#4ade80;font-size:15px;font-weight:900;letter-spacing:0.06em;">✓ VERIFIED</div>`,
    animate: (el) => {
      const s = el.querySelector(".d16-s");
      return gsap.timeline({ repeat: -1, repeatDelay: 0.7 })
        .fromTo(s, { scale: 2.2, opacity: 0, rotation: -12 }, { scale: 1, opacity: 1, rotation: -4, duration: 0.28, ease: "power4.out" });
    }
  },

  // =========================================================================
  // 5. SAAS, BENTO & GLASS UI — APPLE / LINEAR (16 styles: SAAS-01 .. SAAS-16)
  // =========================================================================
  {
    id: "SAAS-01",
    cat: "saas",
    tag: "Apple · Bento",
    title: "Apple Bento Grid Cascade",
    desc: "เลย์เอาต์การ์ด Bento Grid อสมมาตรสไตล์งานเปิดตัว Apple เด้งเข้าทีละช่องแบบทแยงมุม",
    stageClass: "",
    html: `<div style="display:grid;grid-template-columns:1.4fr 1fr;gap:6px;width:168px;">
      <div class="sa1-c" style="height:40px;border-radius:10px;background:linear-gradient(135deg,#3b82f6,#6366f1);padding:6px;font-size:10px;font-weight:700;">⚡ 10x Faster</div>
      <div class="sa1-c" style="height:40px;border-radius:10px;background:#1e293b;border:1px solid #334155;padding:6px;font-size:10px;">60fps</div>
      <div class="sa1-c" style="height:34px;border-radius:10px;background:#1e293b;border:1px solid #334155;padding:6px;font-size:10px;">AI Sync</div>
      <div class="sa1-c" style="height:34px;border-radius:10px;background:linear-gradient(135deg,#f25c2a,#f59e0b);padding:6px;font-size:10px;font-weight:700;">PRO</div>
    </div>`,
    animate: (el) => {
      const cs = el.querySelectorAll(".sa1-c");
      return gsap.timeline({ repeat: -1, repeatDelay: 0.6 })
        .fromTo(cs, { scale: 0.75, y: 12, opacity: 0 }, { scale: 1, y: 0, opacity: 1, stagger: 0.12, duration: 0.4, ease: "back.out(1.6)" });
    }
  },
  {
    id: "SAAS-02",
    cat: "saas",
    tag: "Linear · Dark",
    title: "Linear Dark Glow Border Card",
    desc: "การ์ดโหมดมืดสไตล์ Linear พร้อมขอบแสงนีออนไหลวนรอบกรอบ ดูพรีเมียมสาย Tech/AI",
    stageClass: "",
    html: `<div class="sa2-b" style="padding:12px 18px;border-radius:14px;background:#0f172a;border:1.5px solid #818cf8;color:#e0e7ff;font-size:12px;font-weight:700;box-shadow:0 0 22px rgba(129,140,248,0.35);">✨ Linear Dark UI</div>`,
    animate: (el) => {
      const b = el.querySelector(".sa2-b");
      return gsap.timeline({ repeat: -1, yoyo: true })
        .to(b, { borderColor: "#38bdf8", boxShadow: "0 0 28px rgba(56,189,248,0.55)", duration: 0.9 });
    }
  },
  {
    id: "SAAS-03",
    cat: "saas",
    tag: "AI · Prompt",
    title: "AI Prompt-to-Magic Reveal",
    desc: "ช่องพิมพ์ Prompt AI พร้อมประกายดาวเด้งสร้างผลลัพธ์ทันที เหมาะกับคลิปโชว์เครื่องมือ AI",
    stageClass: "",
    html: `<div style="width:174px;display:flex;flex-direction:column;gap:6px;">
      <div style="padding:6px 10px;border-radius:99px;background:#1e293b;border:1px solid #6366f1;font-size:10px;color:#c7d2fe;">✨ สร้างคลิปขายของ 60fps...</div>
      <div class="sa3-o" style="padding:6px 10px;border-radius:10px;background:linear-gradient(135deg,#4f46e5,#06b6d4);font-size:10px;color:#fff;font-weight:700;">🎬 Done in 3.2s!</div>
    </div>`,
    animate: (el) => {
      const o = el.querySelector(".sa3-o");
      return gsap.timeline({ repeat: -1, repeatDelay: 0.6 })
        .fromTo(o, { scale: 0.7, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.45, ease: "back.out(1.8)" });
    }
  },
  {
    id: "SAAS-04",
    cat: "saas",
    tag: "macOS · ⌘K",
    title: "Command Palette (⌘K) Pop",
    desc: "หน้าต่าง Command Menu (⌘K) เด้งขึ้นพร้อมแถบไฮไลต์เลื่อนเลือกคำสั่งอัตโนมัติ",
    stageClass: "cam-bg",
    html: `<div style="width:166px;border-radius:10px;background:#111827;border:1px solid #374151;padding:6px;font-size:10px;display:flex;flex-direction:column;gap:3px;">
      <div style="color:#9ca3af;padding:2px 6px;">⌘K Quick Action</div>
      <div class="sa4-r1" style="padding:4px 6px;border-radius:6px;background:#3b82f6;color:#fff;">🚀 Export 4K 60fps</div>
      <div class="sa4-r2" style="padding:4px 6px;border-radius:6px;color:#d1d5db;">✨ Auto Captions</div>
    </div>`,
    animate: (el) => {
      const r1 = el.querySelector(".sa4-r1");
      const r2 = el.querySelector(".sa4-r2");
      return gsap.timeline({ repeat: -1, yoyo: true, repeatDelay: 0.4 })
        .to(r1, { backgroundColor: "transparent", color: "#d1d5db", duration: 0.25 }, 0.3)
        .to(r2, { backgroundColor: "#3b82f6", color: "#fff", duration: 0.25 }, 0.3);
    }
  },
  {
    id: "SAAS-05",
    cat: "saas",
    tag: "Apple · Glass",
    title: "Liquid Glass Dock Magnify",
    desc: "แถบ Dock กระจกใสสไตล์ macOS/iOS ไอคอนขยายขึ้นทีละอันตามจังหวะเมาส์",
    stageClass: "cam-bg",
    html: `<div style="display:flex;gap:8px;padding:7px 12px;border-radius:16px;background:rgba(255,255,255,0.12);backdrop-filter:blur(10px);border:1px solid rgba(255,255,255,0.2);">
      <div class="sa5-i" style="width:24px;height:24px;border-radius:7px;background:#38bdf8;display:flex;align-items:center;justify-content:center;font-size:13px;">🎬</div>
      <div class="sa5-i" style="width:24px;height:24px;border-radius:7px;background:#f25c2a;display:flex;align-items:center;justify-content:center;font-size:13px;">🔥</div>
      <div class="sa5-i" style="width:24px;height:24px;border-radius:7px;background:#4ade80;display:flex;align-items:center;justify-content:center;font-size:13px;">⚡</div>
      <div class="sa5-i" style="width:24px;height:24px;border-radius:7px;background:#a855f7;display:flex;align-items:center;justify-content:center;font-size:13px;">✨</div>
    </div>`,
    animate: (el) => {
      const is = el.querySelectorAll(".sa5-i");
      return gsap.timeline({ repeat: -1 })
        .to(is, { scale: 1.45, y: -8, stagger: { each: 0.16, yoyo: true, repeat: 1 }, duration: 0.26, ease: "sine.inOut" });
    }
  },
  {
    id: "SAAS-06",
    cat: "saas",
    tag: "Metrics · KPI",
    title: "Live Glass KPI Metric Tiles",
    desc: "การ์ดตัวเลข KPI 3 ช่อง (+248% / 0.2s / 99.9%) เด้งโชว์ประสิทธิภาพระบบหรือผลลัพธ์สินค้า",
    stageClass: "",
    html: `<div style="display:flex;gap:6px;">
      <div class="sa6-k" style="padding:8px 9px;border-radius:10px;background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.12);text-align:center;"><div style="font-size:13px;font-weight:800;color:#4ade80;">+248%</div><div style="font-size:8px;color:#94a3b8;">ROAS</div></div>
      <div class="sa6-k" style="padding:8px 9px;border-radius:10px;background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.12);text-align:center;"><div style="font-size:13px;font-weight:800;color:#38bdf8;">0.2s</div><div style="font-size:8px;color:#94a3b8;">SPEED</div></div>
      <div class="sa6-k" style="padding:8px 9px;border-radius:10px;background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.12);text-align:center;"><div style="font-size:13px;font-weight:800;color:#facc15;">99.9%</div><div style="font-size:8px;color:#94a3b8;">UPTIME</div></div>
    </div>`,
    animate: (el) => {
      const ks = el.querySelectorAll(".sa6-k");
      return gsap.timeline({ repeat: -1, repeatDelay: 0.6 })
        .fromTo(ks, { y: 14, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.14, duration: 0.35, ease: "back.out(1.6)" });
    }
  },
  {
    id: "SAAS-07",
    cat: "saas",
    tag: "Dev · Terminal",
    title: "Code Diff Typing Terminal",
    desc: "หน้าต่าง Terminal แสดงบรรทัดลบสีแดง (-) และเพิ่มสีเขียว (+) สำหรับคลิปเปิดตัวโปรเจกต์/Dev",
    stageClass: "",
    html: `<div style="width:174px;padding:8px 10px;border-radius:9px;background:#0b0f19;border:1px solid #1e293b;font-family:monospace;font-size:10px;line-height:1.5;">
      <div class="sa7-l" style="color:#f87171;">- manual_edit()</div>
      <div class="sa7-l" style="color:#4ade80;">+ ai_render_60fps()</div>
    </div>`,
    animate: (el) => {
      const ls = el.querySelectorAll(".sa7-l");
      return gsap.timeline({ repeat: -1, repeatDelay: 0.6 })
        .fromTo(ls, { opacity: 0, x: -8 }, { opacity: 1, x: 0, stagger: 0.35, duration: 0.3 });
    }
  },
  {
    id: "SAAS-08",
    cat: "saas",
    tag: "UI · Upload",
    title: "Drag & Drop File Upload",
    desc: "ไอคอนไฟล์ลอยลงกล่องประแล้วโหลดเต็ม 100% ทันที โชว์ความง่ายแบบลากวางจบ",
    stageClass: "cream",
    html: `<div style="width:162px;padding:10px;border-radius:12px;border:2px dashed #6366f1;background:#eef2ff;text-align:center;">
      <div class="sa8-f" style="font-size:18px;">📄</div>
      <div style="height:5px;border-radius:99px;background:#c7d2fe;margin-top:6px;overflow:hidden;"><div class="sa8-b" style="width:0%;height:100%;background:#4f46e5;"></div></div>
    </div>`,
    animate: (el) => {
      const f = el.querySelector(".sa8-f");
      const b = el.querySelector(".sa8-b");
      return gsap.timeline({ repeat: -1, repeatDelay: 0.5 })
        .fromTo(f, { y: -16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4, ease: "bounce.out" })
        .to(b, { width: "100%", duration: 0.7, ease: "power2.out" });
    }
  },
  {
    id: "SAAS-09",
    cat: "saas",
    tag: "UI · Toggle",
    title: "Tactile Switch Mode Flip",
    desc: "สวิตช์เปิด-ปิดขนาดใหญ่สลับโหมด (โหมดธรรมดา → โหมดโปร/AI) พร้อมเปลี่ยนสีพื้นหลังทันที",
    stageClass: "",
    html: `<div class="sa9-tr" style="width:76px;height:38px;border-radius:99px;background:#334155;padding:4px;display:flex;align-items:center;">
      <div class="sa9-kn" style="width:30px;height:30px;border-radius:50%;background:#fff;"></div>
    </div>`,
    animate: (el) => {
      const tr = el.querySelector(".sa9-tr");
      const kn = el.querySelector(".sa9-kn");
      return gsap.timeline({ repeat: -1, yoyo: true, repeatDelay: 0.4 })
        .to(kn, { x: 38, duration: 0.4, ease: "back.out(1.6)" }, 0)
        .to(tr, { backgroundColor: "#22c55e", duration: 0.4 }, 0);
    }
  },
  {
    id: "SAAS-10",
    cat: "saas",
    tag: "3D · Isometric",
    title: "3D Isometric UI Layer Stack",
    desc: "หน้าจอแอป 3 ชั้นเอียง Isometric แยกตัวลอยในอากาศ โชว์โครงสร้างฟีเจอร์แบบล้ำสมัย",
    stageClass: "",
    html: `<div style="position:relative;width:110px;height:76px;">
      <div class="sa10-a" style="position:absolute;inset:14px 10px 6px 10px;border-radius:10px;background:rgba(99,102,241,0.35);border:1px solid #818cf8;transform:rotateX(55deg) rotateZ(-28deg);"></div>
      <div class="sa10-b" style="position:absolute;inset:8px 10px 12px 10px;border-radius:10px;background:rgba(56,189,248,0.45);border:1px solid #38bdf8;transform:rotateX(55deg) rotateZ(-28deg);"></div>
      <div class="sa10-c" style="position:absolute;inset:2px 10px 18px 10px;border-radius:10px;background:rgba(255,255,255,0.9);transform:rotateX(55deg) rotateZ(-28deg);"></div>
    </div>`,
    animate: (el) => {
      const a = el.querySelector(".sa10-a");
      const c = el.querySelector(".sa10-c");
      return gsap.timeline({ repeat: -1, yoyo: true })
        .to(a, { y: 12, duration: 0.9, ease: "sine.inOut" }, 0)
        .to(c, { y: -12, duration: 0.9, ease: "sine.inOut" }, 0);
    }
  },
  {
    id: "SAAS-11",
    cat: "saas",
    tag: "Workflow · Nodes",
    title: "Automated Workflow Pipeline",
    desc: "โหนดการทำงานอัตโนมัติ 3 ขั้นตอน (ถ่าย → AI ตัด → โพสต์) มีแสงวิ่งผ่านทีละสเต็ป",
    stageClass: "",
    html: `<div style="display:flex;align-items:center;gap:6px;">
      <div class="sa11-n" style="padding:6px 8px;border-radius:8px;background:#1e293b;border:1px solid #475569;font-size:10px;">📹 คลิป</div>
      <span style="color:#64748b;">→</span>
      <div class="sa11-n" style="padding:6px 8px;border-radius:8px;background:#1e293b;border:1px solid #475569;font-size:10px;">🤖 AI</div>
      <span style="color:#64748b;">→</span>
      <div class="sa11-n" style="padding:6px 8px;border-radius:8px;background:#1e293b;border:1px solid #475569;font-size:10px;">🚀 โพสต์</div>
    </div>`,
    animate: (el) => {
      const ns = el.querySelectorAll(".sa11-n");
      return gsap.timeline({ repeat: -1 })
        .to(ns, { borderColor: "#facc15", scale: 1.12, stagger: { each: 0.3, yoyo: true, repeat: 1 }, duration: 0.25 });
    }
  },
  {
    id: "SAAS-12",
    cat: "saas",
    tag: "Pricing · Spotlight",
    title: "Pricing Tier PRO Spotlight",
    desc: "การ์ดแพ็กเกจ 3 ระดับ การ์ดกลาง (PRO / คุ้มสุด) ยกตัวขึ้นพร้อมแสงไฮไลต์",
    stageClass: "",
    html: `<div style="display:flex;gap:6px;align-items:flex-end;">
      <div style="width:44px;height:44px;border-radius:8px;background:#1e293b;font-size:9px;display:flex;align-items:center;justify-content:center;color:#94a3b8;">Free</div>
      <div class="sa12-p" style="width:54px;height:56px;border-radius:10px;background:linear-gradient(135deg,#f25c2a,#f59e0b);font-size:10px;font-weight:800;display:flex;align-items:center;justify-content:center;color:#fff;">PRO ★</div>
      <div style="width:44px;height:44px;border-radius:8px;background:#1e293b;font-size:9px;display:flex;align-items:center;justify-content:center;color:#94a3b8;">Team</div>
    </div>`,
    animate: (el) => {
      const p = el.querySelector(".sa12-p");
      return gsap.timeline({ repeat: -1, yoyo: true })
        .to(p, { y: -8, scale: 1.08, boxShadow: "0 12px 24px rgba(242,92,42,0.45)", duration: 0.7, ease: "sine.inOut" });
    }
  },
  {
    id: "SAAS-13",
    cat: "saas",
    tag: "Demo · Cursor",
    title: "Cursor Click Ripple Demo",
    desc: "ลูกศรเมาส์เลื่อนมากดปุ่มพร้อมคลื่นวงกลม Ripple + ปุ่มเปลี่ยนสี ใช้ทำเดโมเว็บ/แอป",
    stageClass: "cream",
    html: `<div style="position:relative;">
      <div class="sa13-btn" style="padding:8px 16px;border-radius:10px;background:#111827;color:#fff;font-size:11px;font-weight:700;">เริ่มใช้งานฟรี</div>
      <div class="sa13-cur" style="position:absolute;right:-14px;bottom:-14px;font-size:18px;">🖱️</div>
    </div>`,
    animate: (el) => {
      const btn = el.querySelector(".sa13-btn");
      const cur = el.querySelector(".sa13-cur");
      return gsap.timeline({ repeat: -1, repeatDelay: 0.5 })
        .fromTo(cur, { x: 24, y: 18 }, { x: -4, y: -4, duration: 0.55, ease: "power2.out" })
        .to(btn, { scale: 0.92, backgroundColor: "#2563eb", duration: 0.14 })
        .to(btn, { scale: 1, duration: 0.18 });
    }
  },
  {
    id: "SAAS-14",
    cat: "saas",
    tag: "Speed · Race",
    title: "Speed Benchmark Race Bars",
    desc: "แถบแข่งความเร็ว 2 เส้น (วิธีเดิม 12s vs ตัวนี้ 0.4s) เห็นภาพความเร็วต่างกันชัดเจน",
    stageClass: "",
    html: `<div style="width:170px;display:flex;flex-direction:column;gap:8px;font-size:9px;">
      <div><div style="color:#94a3b8;margin-bottom:2px;">แบบเดิม (12s)</div><div style="height:7px;background:#1e293b;border-radius:99px;overflow:hidden;"><div class="sa14-a" style="width:0%;height:100%;background:#64748b;"></div></div></div>
      <div><div style="color:#4ade80;margin-bottom:2px;">ตัวนี้ (0.4s ⚡)</div><div style="height:7px;background:#1e293b;border-radius:99px;overflow:hidden;"><div class="sa14-b" style="width:0%;height:100%;background:#4ade80;"></div></div></div>
    </div>`,
    animate: (el) => {
      const a = el.querySelector(".sa14-a");
      const b = el.querySelector(".sa14-b");
      return gsap.timeline({ repeat: -1, repeatDelay: 0.6 })
        .to(b, { width: "100%", duration: 0.35, ease: "power3.out" }, 0)
        .to(a, { width: "42%", duration: 1.2, ease: "none" }, 0);
    }
  },
  {
    id: "SAAS-15",
    cat: "saas",
    tag: "Ecosystem · Orbit",
    title: "Floating Integration Orbit",
    desc: "โลโก้หลักตรงกลางมีไอคอนเครื่องมือเชื่อมต่อโคจรรอบๆ โชว์ความครบวงจร",
    stageClass: "",
    html: `<div style="position:relative;width:90px;height:90px;display:flex;align-items:center;justify-content:center;">
      <div style="width:32px;height:32px;border-radius:10px;background:#f25c2a;display:flex;align-items:center;justify-content:center;font-size:15px;">⚡</div>
      <div class="sa15-o" style="position:absolute;inset:0;border:1px solid rgba(255,255,255,0.14);border-radius:50%;">
        <div style="position:absolute;top:-7px;left:38px;font-size:12px;">📱</div>
        <div style="position:absolute;bottom:-7px;left:38px;font-size:12px;">🛒</div>
      </div>
    </div>`,
    animate: (el) => {
      const o = el.querySelector(".sa15-o");
      return gsap.timeline({ repeat: -1 })
        .to(o, { rotation: 360, duration: 3.4, ease: "none" });
    }
  },
  {
    id: "SAAS-16",
    cat: "saas",
    tag: "Keynote · Outro",
    title: "Apple Keynote Spotlight Finale",
    desc: "ฉากปิดท้ายโลโก้แบรนด์เรืองแสงกลางสปอตไลต์โทนมืด เรียบหรูจำง่ายระดับ Keynote",
    stageClass: "",
    html: `<div class="sa16-w" style="font-size:20px;font-weight:900;background:linear-gradient(180deg,#fff,#94a3b8);-webkit-background-clip:text;-webkit-text-fill-color:transparent;letter-spacing:0.06em;">PRO STUDIO</div>`,
    animate: (el) => {
      const w = el.querySelector(".sa16-w");
      return gsap.timeline({ repeat: -1, yoyo: true })
        .fromTo(w, { opacity: 0.35, scale: 0.94 }, { opacity: 1, scale: 1.06, duration: 1.1, ease: "sine.inOut" });
    }
  },

  // =========================================================================
  // 6. RETRO, ANIME, PIXEL & MIXED MEDIA (16 styles: RETRO-01 .. RETRO-16)
  // =========================================================================
  {
    id: "RETRO-01",
    cat: "retro",
    tag: "Y2K · Win95",
    title: "Windows 95 Error Dialog Stack",
    desc: "หน้าต่างแจ้งเตือน Windows 95 เด้งซ้อนทแยงมุมสไตล์ Y2K เหมาะกับมุกตลก/หยุดนิ้ว",
    stageClass: "",
    html: `<div style="position:relative;width:155px;height:70px;">
      <div class="r1-w" style="position:absolute;top:0;left:0;width:128px;background:#c0c0c0;border:2px outset #fff;color:#000;font-size:10px;font-family:monospace;">
        <div style="background:#000080;color:#fff;padding:2px 5px;font-weight:700;">⚠️ Alert.exe</div>
        <div style="padding:6px;">ของมันต้องมี! [OK]</div>
      </div>
      <div class="r1-w" style="position:absolute;top:16px;left:22px;width:128px;background:#c0c0c0;border:2px outset #fff;color:#000;font-size:10px;font-family:monospace;">
        <div style="background:#000080;color:#fff;padding:2px 5px;font-weight:700;">⚠️ Alert.exe</div>
        <div style="padding:6px;">กดตะกร้าด่วน! [OK]</div>
      </div>
    </div>`,
    animate: (el) => {
      const ws = el.querySelectorAll(".r1-w");
      return gsap.timeline({ repeat: -1, repeatDelay: 0.6 })
        .fromTo(ws, { scale: 0.6, opacity: 0 }, { scale: 1, opacity: 1, stagger: 0.25, duration: 0.18, ease: "steps(1)" });
    }
  },
  {
    id: "RETRO-02",
    cat: "retro",
    tag: "VHS · HUD",
    title: "VHS Camcorder REC Overlay",
    desc: "กรอบกล้องวิดีโอยุค 90 พร้อมไฟแดง ● REC กะพริบและตัวเลขเวลา สร้างฟีลเรียล/Vlog",
    stageClass: "cam-bg",
    html: `<div style="width:172px;height:78px;border:1.5px solid rgba(255,255,255,0.35);padding:7px 9px;display:flex;flex-direction:column;justify-content:space-between;font-family:monospace;font-size:10px;color:#fff;">
      <div style="display:flex;justify-content:space-between;"><span><span class="r2-dot" style="color:#ef4444;">●</span> REC</span><span>SP 60FPS</span></div>
      <div style="display:flex;justify-content:space-between;opacity:0.8;"><span>00:12:48</span><span>DEC 2026</span></div>
    </div>`,
    animate: (el) => {
      const d = el.querySelector(".r2-dot");
      return gsap.timeline({ repeat: -1 })
        .to(d, { opacity: 0, duration: 0.45, ease: "steps(1)", yoyo: true, repeat: 1 });
    }
  },
  {
    id: "RETRO-03",
    cat: "retro",
    tag: "Y2K · Chrome",
    title: "Y2K Liquid Chrome Pill",
    desc: "ป้ายโลหะโครเมียมเงาวับพร้อมดาว 4 แฉกวิบวับ สไตล์แฟชั่น Y2K / Gen-Z",
    stageClass: "",
    html: `<div style="position:relative;">
      <div style="padding:8px 18px;border-radius:99px;background:linear-gradient(180deg,#fff,#94a3b8 50%,#e2e8f0);color:#0f172a;font-size:13px;font-weight:900;box-shadow:0 6px 20px rgba(255,255,255,0.25);">✦ Y2K DROP ✦</div>
      <div class="r3-s" style="position:absolute;top:-10px;right:-6px;font-size:16px;color:#fff;">✦</div>
    </div>`,
    animate: (el) => {
      const s = el.querySelector(".r3-s");
      return gsap.timeline({ repeat: -1, yoyo: true })
        .to(s, { scale: 1.5, rotation: 90, duration: 0.65, ease: "sine.inOut" });
    }
  },
  {
    id: "RETRO-04",
    cat: "retro",
    tag: "Anime · Manga",
    title: "Manga Impact Speed Burst",
    desc: "เส้นสปีดไลน์มังงะ + ตัวหนังสือกระแทก 'ปัง!!' เพิ่มความมันส์แบบอนิเมะตอนไฮไลต์จุดพีค",
    stageClass: "cream",
    html: `<div class="r4-b" style="padding:8px 18px;background:#facc15;border:3px solid #111;box-shadow:5px 5px 0 #111;color:#111;font-size:20px;font-weight:900;transform:skewX(-10deg);">ปังมาก!! 💥</div>`,
    animate: (el) => {
      const b = el.querySelector(".r4-b");
      return gsap.timeline({ repeat: -1, repeatDelay: 0.5 })
        .fromTo(b, { scale: 1.7, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.22, ease: "power4.out" })
        .to(b, { x: 3, duration: 0.05, yoyo: true, repeat: 5 });
    }
  },
  {
    id: "RETRO-05",
    cat: "retro",
    tag: "8-Bit · Game",
    title: "8-Bit Arcade LEVEL UP Bar",
    desc: "หลอดพลังพิกเซลเต็ม + ข้อความ LEVEL UP! ลอยขึ้น สไตล์เกมอาร์เคด/Pixel Art",
    stageClass: "",
    html: `<div style="display:flex;flex-direction:column;align-items:center;gap:6px;font-family:monospace;">
      <div class="r5-lv" style="font-size:13px;font-weight:900;color:#4ade80;">▲ LEVEL UP! +99</div>
      <div style="display:flex;gap:3px;">
        <div class="r5-h" style="width:16px;height:10px;background:#ef4444;"></div>
        <div class="r5-h" style="width:16px;height:10px;background:#ef4444;"></div>
        <div class="r5-h" style="width:16px;height:10px;background:#ef4444;"></div>
        <div class="r5-h" style="width:16px;height:10px;background:#facc15;"></div>
      </div>
    </div>`,
    animate: (el) => {
      const lv = el.querySelector(".r5-lv");
      const hs = el.querySelectorAll(".r5-h");
      return gsap.timeline({ repeat: -1, repeatDelay: 0.4 })
        .fromTo(hs, { opacity: 0.2 }, { opacity: 1, stagger: 0.14, duration: 0.12, ease: "steps(1)" })
        .fromTo(lv, { y: 8, opacity: 0 }, { y: -4, opacity: 1, duration: 0.35, ease: "steps(3)" });
    }
  },
  {
    id: "RETRO-06",
    cat: "retro",
    tag: "Print · Riso",
    title: "Riso Print Halftone Offset",
    desc: "เอฟเฟกต์พิมพ์ริโซกราฟสีส้ม-ฟ้าเหลื่อมกันแบบงานอาร์ตสิ่งพิมพ์ สวยมีเอกลักษณ์ไม่ซ้ำใคร",
    stageClass: "cream",
    html: `<div style="position:relative;font-size:22px;font-weight:900;">
      <span class="r6-a" style="position:absolute;left:-3px;top:-2px;color:#06b6d4;mix-blend-mode:multiply;">RISO ART</span>
      <span style="position:relative;color:#f43f5e;mix-blend-mode:multiply;">RISO ART</span>
    </div>`,
    animate: (el) => {
      const a = el.querySelector(".r6-a");
      return gsap.timeline({ repeat: -1, yoyo: true })
        .to(a, { x: 5, y: 3, duration: 0.45, ease: "steps(2)" });
    }
  },
  {
    id: "RETRO-07",
    cat: "retro",
    tag: "CRT · Hacker",
    title: "CRT Green Phosphor Terminal",
    desc: "จอคอมพิวเตอร์ฟอสเฟอร์สีเขียวพร้อมเคอร์เซอร์กะพริบ ฟีลแฮกเกอร์/รีโทรไซไฟ",
    stageClass: "",
    html: `<div style="width:170px;padding:10px;border-radius:8px;background:#041208;border:1px solid #22c55e;font-family:monospace;font-size:11px;color:#4ade80;text-shadow:0 0 8px #22c55e;">
      &gt; SYSTEM_READY<span class="r7-c">█</span>
    </div>`,
    animate: (el) => {
      const c = el.querySelector(".r7-c");
      return gsap.timeline({ repeat: -1 })
        .to(c, { opacity: 0, duration: 0.4, ease: "steps(1)", yoyo: true, repeat: 1 });
    }
  },
  {
    id: "RETRO-08",
    cat: "retro",
    tag: "DIY · Collage",
    title: "Scrapbook Tape Cutout Sticker",
    desc: "รูปไดคัตแปะเทปกาวโปร่งแสงขยับ Stop-Motion ฟีลสมุดแปะภาพแนว Lifestyle/Beauty",
    stageClass: "cream",
    html: `<div class="r8-c" style="position:relative;padding:10px 14px;background:#fff;border:2px dashed #94a3b8;transform:rotate(-4deg);box-shadow:0 6px 14px rgba(0,0,0,0.1);color:#111;font-size:12px;font-weight:800;">
      <div style="position:absolute;top:-8px;left:35%;width:38px;height:14px;background:rgba(250,204,21,0.75);transform:rotate(3deg);"></div>
      ✂️ CUTOUT LOOK
    </div>`,
    animate: (el) => {
      const c = el.querySelector(".r8-c");
      return gsap.timeline({ repeat: -1, yoyo: true })
        .to(c, { rotation: 4, duration: 0.5, ease: "steps(2)" });
    }
  },
  {
    id: "RETRO-09",
    cat: "retro",
    tag: "Swiss · Brutalist",
    title: "Brutalist Yellow Marquee Banner",
    desc: "แถบตัวอักษรวิ่งพื้นเหลืองตัดดำสไตล์ Swiss Brutalist โหด เท่ อ่านง่ายสะดุดตา",
    stageClass: "",
    html: `<div style="width:186px;background:#facc15;color:#111;border:2px solid #111;padding:6px 0;overflow:hidden;transform:rotate(-2deg);">
      <div class="r9-m" style="white-space:nowrap;font-size:13px;font-weight:900;">NEW DROP ★ HOT ITEM ★ MUST HAVE ★ NEW DROP ★</div>
    </div>`,
    animate: (el) => {
      const m = el.querySelector(".r9-m");
      return gsap.timeline({ repeat: -1 })
        .fromTo(m, { x: 0 }, { x: -160, duration: 2.2, ease: "none" });
    }
  },
  {
    id: "RETRO-10",
    cat: "retro",
    tag: "Sci-Fi · HUD",
    title: "Cyberpunk Neon HUD Frame",
    desc: "กรอบ HUD นีออนสีฟ้า-ชมพูไซเบอร์พังก์ เหมาะกับคลิปเกมมิ่ง แกดเจ็ต และเทคโนโลยีล้ำยุค",
    stageClass: "",
    html: `<div class="r10-f" style="padding:10px 16px;border:2px solid #06b6d4;box-shadow:0 0 14px rgba(6,182,212,0.5), inset 0 0 10px rgba(236,72,153,0.3);color:#67e8f9;font-family:monospace;font-size:12px;font-weight:700;">[ CYBER_HUD_01 ]</div>`,
    animate: (el) => {
      const f = el.querySelector(".r10-f");
      return gsap.timeline({ repeat: -1, yoyo: true })
        .to(f, { borderColor: "#ec4899", color: "#f9a8d4", duration: 0.8 });
    }
  },
  {
    id: "RETRO-11",
    cat: "retro",
    tag: "Photo · Instant",
    title: "Polaroid Drop & Develop",
    desc: "กรอบโพลารอยด์ร่วงลงมาแล้วภาพค่อยๆ ชัดขึ้นจากมืดเป็นสว่างเหมือนฟิล์มจริง",
    stageClass: "cam-bg",
    html: `<div class="r11-p" style="width:82px;padding:6px 6px 18px;background:#fff;border-radius:3px;box-shadow:0 10px 24px rgba(0,0,0,0.4);transform:rotate(-5deg);">
      <div class="r11-i" style="height:52px;background:linear-gradient(135deg,#f59e0b,#ec4899);display:flex;align-items:center;justify-content:center;font-size:20px;">📸</div>
    </div>`,
    animate: (el) => {
      const p = el.querySelector(".r11-p");
      const i = el.querySelector(".r11-i");
      return gsap.timeline({ repeat: -1, repeatDelay: 0.6 })
        .fromTo(p, { y: -24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45, ease: "back.out(1.6)" })
        .fromTo(i, { filter: "brightness(0.15)" }, { filter: "brightness(1)", duration: 0.9 }, "-=0.1");
    }
  },
  {
    id: "RETRO-12",
    cat: "retro",
    tag: "Doodle · Sketch",
    title: "Chalkboard Hand-Drawn Underline",
    desc: "เส้นขีดใต้แบบวาดชอล์กบนกระดานดำ น่ารักเป็นกันเอง เหมาะกับคลิปสอน/เล่าเรื่อง",
    stageClass: "",
    html: `<div style="display:flex;flex-direction:column;align-items:center;">
      <div style="font-size:15px;font-weight:700;color:#fff;">จดจำไว้เลยนะ!</div>
      <svg width="110" height="14" viewBox="0 0 110 14"><path class="r12-l" d="M4 9 Q 55 2, 106 8" fill="none" stroke="#facc15" stroke-width="3" stroke-linecap="round" stroke-dasharray="115" stroke-dashoffset="115"/></svg>
    </div>`,
    animate: (el) => {
      const l = el.querySelector(".r12-l");
      return gsap.timeline({ repeat: -1, repeatDelay: 0.6 })
        .to(l, { strokeDashoffset: 0, duration: 0.6, ease: "power2.out" });
    }
  },
  {
    id: "RETRO-13",
    cat: "retro",
    tag: "Lo-Fi · Audio",
    title: "Retro Cassette Tape Spin",
    desc: "ม้วนเทปคาสเซ็ตต์หมุนคลอไปกับเพลง Lo-Fi สร้างอารมณ์ชิลล์ๆ ในคลิปรีวิวคาเฟ่/ไลฟ์สไตล์",
    stageClass: "cream",
    html: `<div style="width:124px;height:66px;border-radius:10px;background:#1e293b;border:2px solid #0f172a;display:flex;align-items:center;justify-content:space-around;padding:0 12px;">
      <div class="r13-w" style="width:24px;height:24px;border-radius:50%;border:3px dashed #facc15;"></div>
      <div class="r13-w" style="width:24px;height:24px;border-radius:50%;border:3px dashed #facc15;"></div>
    </div>`,
    animate: (el) => {
      const ws = el.querySelectorAll(".r13-w");
      return gsap.timeline({ repeat: -1 })
        .to(ws, { rotation: 360, duration: 1.8, ease: "none" });
    }
  },
  {
    id: "RETRO-14",
    cat: "retro",
    tag: "Comic · Pop",
    title: "Comic Speech Bubble Pop",
    desc: "กล่องคำพูดการ์ตูนคอมมิคขอบหนาเด้งขึ้นมาข้างตัวคนพูด เพิ่มความสนุกแบบการ์ตูน",
    stageClass: "cream",
    html: `<div class="r14-b" style="padding:8px 16px;border-radius:18px;background:#fff;border:3px solid #111;box-shadow:4px 4px 0 #111;color:#111;font-size:15px;font-weight:900;">WOW!! จริงดิ?!</div>`,
    animate: (el) => {
      const b = el.querySelector(".r14-b");
      return gsap.timeline({ repeat: -1, repeatDelay: 0.5 })
        .fromTo(b, { scale: 0.4, rotation: -8 }, { scale: 1.06, rotation: 2, duration: 0.4, ease: "back.out(2.2)" });
    }
  },
  {
    id: "RETRO-15",
    cat: "retro",
    tag: "Receipt · Summary",
    title: "Thermal Receipt Printout",
    desc: "ใบเสร็จกระดาษความร้อนไหลปริ้นท์รายการสรุปค่าใช้จ่าย/ความคุ้มค่าทีละบรรทัด",
    stageClass: "cam-bg",
    html: `<div class="r15-rc" style="width:134px;padding:8px 10px;background:#fff;color:#111;font-family:monospace;font-size:9px;line-height:1.5;box-shadow:0 8px 18px rgba(0,0,0,0.35);">
      <div style="text-align:center;font-weight:800;border-bottom:1px dashed #94a3b8;padding-bottom:3px;">RECEIPT</div>
      <div style="display:flex;justify-content:space-between;margin-top:3px;"><span>คุณภาพ</span><span>10/10</span></div>
      <div style="display:flex;justify-content:space-between;font-weight:800;"><span>TOTAL</span><span>฿299</span></div>
    </div>`,
    animate: (el) => {
      const rc = el.querySelector(".r15-rc");
      return gsap.timeline({ repeat: -1, repeatDelay: 0.6 })
        .fromTo(rc, { y: 26, opacity: 0 }, { y: 0, opacity: 1, duration: 0.65, ease: "steps(6)" });
    }
  },
  {
    id: "RETRO-16",
    cat: "retro",
    tag: "Glitch · RGB",
    title: "RGB Chromatic Split Glitch",
    desc: "ตัวหนังสือแยกสี RGB (ฟ้า-ชมพู) สั่นกระตุกแบบ Glitch สำหรับจังหวะ Drop หรือเปลี่ยนซีนมันส์ๆ",
    stageClass: "",
    html: `<div style="position:relative;font-size:20px;font-weight:900;">
      <span class="r16-c" style="position:absolute;left:-2px;color:#06b6d4;opacity:0.85;">GLITCH HIT</span>
      <span class="r16-m" style="position:absolute;left:2px;color:#ec4899;opacity:0.85;">GLITCH HIT</span>
      <span style="position:relative;color:#fff;">GLITCH HIT</span>
    </div>`,
    animate: (el) => {
      const c = el.querySelector(".r16-c");
      const m = el.querySelector(".r16-m");
      return gsap.timeline({ repeat: -1, repeatDelay: 0.5 })
        .to(c, { x: -4, y: 1, duration: 0.08, yoyo: true, repeat: 5 }, 0)
        .to(m, { x: 4, y: -1, duration: 0.08, yoyo: true, repeat: 5 }, 0);
    }
  }
];
