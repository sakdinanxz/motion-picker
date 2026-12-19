import re, json, pathlib

catalog_path = pathlib.Path("/Users/dovyqwe/.agents/skills/doorless-explainer-video/references/style-catalog.md")
text = catalog_path.read_text(encoding="utf-8")

cat_labels = {
    "01": "Product & App",
    "02": "Viral Shorts",
    "03": "AI & Tech",
    "04": "Investigation",
    "05": "Money & Maps",
    "06": "3D Cutaway",
    "07": "Mindset & Books",
    "08": "Cinema Essay",
}

current_sec = "01"
exp_items = []
for line in text.splitlines():
    m_sec = re.match(r"^## (\d{2}) · (.+)$", line)
    if m_sec:
        current_sec = m_sec.group(1)
        continue
    if line.startswith("| ") and re.match(r"^\|\s*\d+\s*\|", line):
        parts = [p.strip() for p in line.strip("|").split("|")]
        if len(parts) < 7:
            continue
        num, slug_cell, title_cell, demo, best_for, bgm, bench = parts[:7]
        m_slug = re.search(r"`([^`]+)`", slug_cell)
        slug = m_slug.group(1) if m_slug else f"style-{num}"
        m_title = re.search(r"\*\*([^*]+)\*\*", title_cell)
        title = m_title.group(1) if m_title else slug
        sec_label = cat_labels.get(current_sec, "Explainer")
        bench_clean = bench if bench and bench != "-" else "Doorless 3D"
        desc = f"{sec_label} · เหมาะกับ: {best_for} · อ้างอิง: {bench_clean}"
        exp_items.append({
            "id": f"EXP-{int(num):03d}",
            "cat": "explainer",
            "tag": f"{sec_label} · {bench_clean.split(' ')[0]}",
            "title": title,
            "desc": desc,
            "slug": slug,
        })

# Real bespoke visual previews for UI Layouts (24) & SmoothUI (24)
REAL_UI_PREVIEWS = [
    # --- UI LAYOUTS (24) ---
    ("UIL-01", "uilayouts", "UI Layouts · Beam", "Animated Beam", "เส้นแสงเลเซอร์วิ่งเชื่อมระหว่างโหนดและโลโก้",
     """<div style="position:relative;width:190px;height:66px;display:flex;align-items:center;justify-content:space-between;padding:0 8px;">
        <div style="width:32px;height:32px;border-radius:10px;background:#1e293b;border:1px solid #38bdf8;display:flex;align-items:center;justify-content:center;font-size:14px;">⚡</div>
        <svg width="106" height="44" viewBox="0 0 106 44"><path d="M2 22 C 30 2, 76 42, 104 22" fill="none" stroke="#1e293b" stroke-width="3"/><path class="p-bm" d="M2 22 C 30 2, 76 42, 104 22" fill="none" stroke="#38bdf8" stroke-width="3" stroke-dasharray="28 110" stroke-dashoffset="0" style="filter:drop-shadow(0 0 6px #38bdf8);"/></svg>
        <div style="width:32px;height:32px;border-radius:10px;background:#1e293b;border:1px solid #a855f7;display:flex;align-items:center;justify-content:center;font-size:14px;">🚀</div>
      </div>""",
     '(el)=>gsap.to(el.querySelector(".p-bm"),{strokeDashoffset:-138,duration:1.3,repeat:-1,ease:"none"})'),

    ("UIL-02", "uilayouts", "UI Layouts · Lens", "Blur Vignette Frame", "ขอบภาพเบลอฟุ้งรอบเฟรมดึงสายตาเข้าจุดโฟกัสกลางจอ",
     """<div style="position:relative;width:180px;height:96px;border-radius:14px;background:linear-gradient(135deg,#f59e0b,#ec4899,#6366f1);display:flex;align-items:center;justify-content:center;overflow:hidden;">
        <div style="font-size:15px;font-weight:900;color:#fff;z-index:2;text-shadow:0 2px 10px rgba(0,0,0,0.4);">FOCUS</div>
        <div class="p-vg" style="position:absolute;inset:0;box-shadow:inset 0 0 28px 14px rgba(10,12,18,0.88);border-radius:14px;"></div>
      </div>""",
     '(el)=>gsap.to(el.querySelector(".p-vg"),{opacity:0.45,duration:1.1,yoyo:true,repeat:-1,ease:"sine.inOut"})'),

    ("UIL-03", "uilayouts", "UI Layouts · Mask", "Clip-Path Morph Reveal", "เปิดภาพด้วยรูปทรง Clip-Path เรขาคณิตเปลี่ยนรูปนุ่มนวล",
     """<div class="p-cp" style="width:150px;height:86px;background:linear-gradient(135deg,#f25c2a,#facc15);display:flex;align-items:center;justify-content:center;font-weight:900;color:#111;font-size:13px;clip-path:polygon(15% 0%,100% 0%,85% 100%,0% 100%);">CLIP REVEAL</div>""",
     '(el)=>gsap.to(el.querySelector(".p-cp"),{clipPath:"polygon(0% 10%,85% 0%,100% 90%,15% 100%)",duration:1.2,yoyo:true,repeat:-1,ease:"power2.inOut"})'),

    ("UIL-04", "uilayouts", "UI Layouts · Glass", "Glassmorphism Panel", "แผ่นกระจกฝ้าโปร่งแสงพร้อมขอบสว่างสะท้อนแสงระดับ iOS",
     """<div style="position:relative;width:176px;height:92px;display:flex;align-items:center;justify-content:center;">
        <div class="p-orb" style="position:absolute;width:62px;height:62px;border-radius:50%;background:linear-gradient(135deg,#38bdf8,#ec4899);left:18px;top:6px;"></div>
        <div style="position:relative;width:154px;height:66px;border-radius:14px;background:rgba(255,255,255,0.14);backdrop-filter:blur(12px);border:1px solid rgba(255,255,255,0.35);display:flex;align-items:center;justify-content:center;color:#fff;font-size:12px;font-weight:700;">Frosted Glass UI</div>
      </div>""",
     '(el)=>gsap.to(el.querySelector(".p-orb"),{x:84,y:16,duration:1.8,yoyo:true,repeat:-1,ease:"sine.inOut"})'),

    ("UIL-05", "uilayouts", "UI Layouts · 3D", "Interactive 3D Globe", "ลูกโลก 3D หมุนพร้อมเส้นละติจูดและจุดพิกัดเชื่อมต่อ",
     """<svg width="96" height="96" viewBox="0 0 96 96">
        <circle cx="48" cy="48" r="38" fill="#0f172a" stroke="#38bdf8" stroke-width="2"/>
        <ellipse class="p-g1" cx="48" cy="48" rx="18" ry="38" fill="none" stroke="rgba(56,189,248,0.55)" stroke-width="1.5"/>
        <ellipse cx="48" cy="48" rx="38" ry="15" fill="none" stroke="rgba(56,189,248,0.45)" stroke-width="1.5"/>
        <circle class="p-g2" cx="62" cy="34" r="4" fill="#facc15"/>
      </svg>""",
     '(el)=>gsap.timeline({repeat:-1,yoyo:true}).to(el.querySelector(".p-g1"),{attr:{rx:34},duration:1.4,ease:"sine.inOut"},0).to(el.querySelector(".p-g2"),{attr:{cx:32},duration:1.4,ease:"sine.inOut"},0)'),

    ("UIL-06", "uilayouts", "UI Layouts · Reveal", "Image Mask Reveal", "เปิดเผยรูปสินค้าด้วยแถบม่านสไลด์ Mask คมกริบ",
     """<div style="position:relative;width:166px;height:84px;border-radius:10px;background:linear-gradient(135deg,#0ea5e9,#22c55e);overflow:hidden;display:flex;align-items:center;justify-content:center;font-weight:900;color:#fff;">PRODUCT SHOT<div class="p-cv" style="position:absolute;inset:0;background:#0f172a;transform-origin:right;"></div></div>""",
     '(el)=>gsap.timeline({repeat:-1,repeatDelay:0.5}).fromTo(el.querySelector(".p-cv"),{scaleX:1},{scaleX:0,duration:0.85,ease:"power3.inOut"})'),

    ("UIL-07", "uilayouts", "UI Layouts · Mobile", "iPhone Duo Showcase", "มือถือ iPhone 2 เครื่องลอยเอียงโชว์แอปและหน้าจอสินค้าคู่กัน",
     """<div style="display:flex;gap:12px;align-items:center;">
        <div class="p-ph1" style="width:46px;height:84px;border-radius:11px;background:linear-gradient(180deg,#1e293b,#0f172a);border:2px solid #475569;padding:4px;display:flex;flex-direction:column;align-items:center;"><div style="width:16px;height:4px;border-radius:99px;background:#000;margin-bottom:6px;"></div><div style="width:100%;flex:1;border-radius:6px;background:linear-gradient(135deg,#38bdf8,#6366f1);"></div></div>
        <div class="p-ph2" style="width:46px;height:84px;border-radius:11px;background:linear-gradient(180deg,#1e293b,#0f172a);border:2px solid #475569;padding:4px;display:flex;flex-direction:column;align-items:center;"><div style="width:16px;height:4px;border-radius:99px;background:#000;margin-bottom:6px;"></div><div style="width:100%;flex:1;border-radius:6px;background:linear-gradient(135deg,#f25c2a,#facc15);"></div></div>
      </div>""",
     '(el)=>gsap.timeline({repeat:-1,yoyo:true}).to(el.querySelector(".p-ph1"),{y:-7,rotation:-5,duration:1,ease:"sine.inOut"},0).to(el.querySelector(".p-ph2"),{y:7,rotation:5,duration:1,ease:"sine.inOut"},0)'),

    ("UIL-08", "uilayouts", "UI Layouts · Modal", "Linear Modal Pop", "หน้าต่าง Modal โทนมืดสไตล์ Linear เปิดขึ้นพร้อมแสงขอบบาง",
     """<div class="p-md" style="width:166px;padding:10px 12px;border-radius:12px;background:#11131a;border:1px solid rgba(129,140,248,0.55);box-shadow:0 18px 36px rgba(0,0,0,0.6);">
        <div style="font-size:11px;font-weight:700;color:#fff;">Create Issue</div>
        <div style="height:6px;width:75%;border-radius:4px;background:#1e293b;margin:7px 0;"></div>
        <div style="display:flex;justify-content:flex-end;"><span style="font-size:9px;padding:2px 8px;border-radius:6px;background:#6366f1;color:#fff;">Save ⌘↵</span></div>
      </div>""",
     '(el)=>gsap.timeline({repeat:-1,repeatDelay:0.6}).fromTo(el.querySelector(".p-md"),{scale:0.82,y:12,opacity:0},{scale:1,y:0,opacity:1,duration:0.45,ease:"back.out(1.7)"})'),

    ("UIL-09", "uilayouts", "UI Layouts · Apple", "Liquid Glass Refraction", "กระจกเหลวหักเหแสง Liquid Glass สไตล์ Apple ยุคใหม่",
     """<div style="position:relative;width:164px;height:66px;border-radius:99px;background:linear-gradient(135deg,rgba(255,255,255,0.28),rgba(255,255,255,0.06));border:1.5px solid rgba(255,255,255,0.5);box-shadow:inset 0 2px 10px rgba(255,255,255,0.45),0 12px 26px rgba(0,0,0,0.4);overflow:hidden;display:flex;align-items:center;justify-content:center;color:#fff;font-weight:800;font-size:12px;">
        Liquid Glass
        <div class="p-lg" style="position:absolute;top:-20px;left:-50px;width:54px;height:110px;background:rgba(255,255,255,0.4);filter:blur(10px);transform:rotate(25deg);"></div>
      </div>""",
     '(el)=>gsap.fromTo(el.querySelector(".p-lg"),{left:"-60px"},{left:"190px",duration:1.4,repeat:-1,repeatDelay:0.4,ease:"power2.inOut"})'),

    ("UIL-10", "uilayouts", "UI Layouts · BG", "Liquid Gradient Mesh", "พื้นหลังเกรเดียนต์สีเหลวไหลวนสมูทแบบไม่ซ้ำจังหวะ",
     """<div style="position:relative;width:180px;height:94px;border-radius:14px;background:#0f172a;overflow:hidden;">
        <div class="p-b1" style="position:absolute;width:90px;height:90px;border-radius:50%;background:#ec4899;filter:blur(22px);top:-10px;left:-10px;"></div>
        <div class="p-b2" style="position:absolute;width:90px;height:90px;border-radius:50%;background:#38bdf8;filter:blur(22px);bottom:-15px;right:-10px;"></div>
      </div>""",
     '(el)=>gsap.timeline({repeat:-1,yoyo:true}).to(el.querySelector(".p-b1"),{x:80,y:25,duration:2,ease:"sine.inOut"},0).to(el.querySelector(".p-b2"),{x:-80,y:-20,duration:2,ease:"sine.inOut"},0)'),

    ("UIL-11", "uilayouts", "UI Layouts · Strip", "Infinite Logo Marquee", "แถบโลโก้/ข้อความวิ่งวนไม่รู้จบไร้รอยต่อ",
     """<div style="width:186px;overflow:hidden;mask-image:linear-gradient(90deg,transparent,#000 18%,#000 82%,transparent);">
        <div class="p-mq" style="display:flex;gap:10px;width:max-content;">
          <span style="padding:6px 10px;border-radius:8px;background:#1e293b;font-size:11px;font-weight:700;">APPLE</span>
          <span style="padding:6px 10px;border-radius:8px;background:#1e293b;font-size:11px;font-weight:700;">LINEAR</span>
          <span style="padding:6px 10px;border-radius:8px;background:#1e293b;font-size:11px;font-weight:700;">VERCEL</span>
          <span style="padding:6px 10px;border-radius:8px;background:#1e293b;font-size:11px;font-weight:700;">STRIPE</span>
          <span style="padding:6px 10px;border-radius:8px;background:#1e293b;font-size:11px;font-weight:700;">APPLE</span>
          <span style="padding:6px 10px;border-radius:8px;background:#1e293b;font-size:11px;font-weight:700;">LINEAR</span>
        </div>
      </div>""",
     '(el)=>gsap.fromTo(el.querySelector(".p-mq"),{x:0},{x:-170,duration:2.4,repeat:-1,ease:"none"})'),

    ("UIL-12", "uilayouts", "UI Layouts · Stat", "Motion Number Roll", "ตัวเลขหมุนกลิ้งขึ้น-ลงแบบ Odometer นุ่มนวล",
     """<div style="display:flex;align-items:baseline;gap:4px;"><span class="p-mn" style="font-size:34px;font-weight:900;color:#4ade80;font-variant-numeric:tabular-nums;">0</span><span style="font-size:14px;color:#94a3b8;font-weight:700;">%</span></div>""",
     '(el)=>{const o={v:12},n=el.querySelector(".p-mn");return gsap.to(o,{v:99,duration:1.3,repeat:-1,yoyo:true,repeatDelay:0.4,ease:"power2.inOut",onUpdate:()=>{n.textContent=Math.round(o.v);}});}'),

    ("UIL-13", "uilayouts", "UI Layouts · Trail", "Mouse Trail Sparkles", "เอฟเฟกต์การ์ด/ประกายวิ่งตามรอยเคอร์เซอร์",
     """<div style="position:relative;width:160px;height:74px;">
        <div class="p-t" style="position:absolute;left:14px;top:36px;width:24px;height:24px;border-radius:6px;background:#f472b6;opacity:0.4;"></div>
        <div class="p-t" style="position:absolute;left:54px;top:24px;width:28px;height:28px;border-radius:7px;background:#a855f7;opacity:0.7;"></div>
        <div class="p-t" style="position:absolute;left:98px;top:12px;width:32px;height:32px;border-radius:8px;background:#38bdf8;"></div>
      </div>""",
     '(el)=>gsap.to(el.querySelectorAll(".p-t"),{y:-10,scale:1.15,stagger:0.12,duration:0.45,yoyo:true,repeat:-1,ease:"sine.inOut"})'),

    ("UIL-14", "uilayouts", "UI Layouts · Texture", "Film Noise Texture", "ชั้นเกรนฟิล์มละเอียดเพิ่มความพรีเมียมและออร์แกนิกให้พื้นหลัง",
     """<div style="width:172px;height:84px;border-radius:12px;background:repeating-radial-gradient(circle at 0 0,rgba(255,255,255,0.06) 0,rgba(0,0,0,0.2) 2px),linear-gradient(135deg,#1e293b,#0f172a);border:1px solid #334155;display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:800;letter-spacing:0.14em;color:#e2e8f0;"><span class="p-gr">ANALOG GRAIN</span></div>""",
     '(el)=>gsap.to(el.querySelector(".p-gr"),{opacity:0.6,duration:0.12,repeat:-1,yoyo:true,ease:"steps(2)"})'),

    ("UIL-15", "uilayouts", "UI Layouts · Scroll", "Scroll Linked Parallax", "องค์ประกอบเลื่อนตามจังหวะ Scroll ต่างระดับความเร็ว",
     """<div style="position:relative;width:166px;height:86px;border-radius:10px;background:#0f172a;border:1px solid #334155;overflow:hidden;">
        <div class="p-s1" style="position:absolute;left:14px;top:14px;width:54px;height:54px;border-radius:10px;background:#1e3a8a;"></div>
        <div class="p-s2" style="position:absolute;right:18px;top:24px;width:64px;height:38px;border-radius:8px;background:#38bdf8;color:#0f172a;font-size:10px;font-weight:800;display:flex;align-items:center;justify-content:center;">PARALLAX</div>
      </div>""",
     '(el)=>gsap.timeline({repeat:-1,yoyo:true}).to(el.querySelector(".p-s1"),{y:14,duration:1.1,ease:"sine.inOut"},0).to(el.querySelector(".p-s2"),{y:-16,duration:1.1,ease:"sine.inOut"},0)'),

    ("UIL-16", "uilayouts", "UI Layouts · Loader", "Shimmer Skeleton Loader", "แถบแสง Shimmer วิ่งผ่านการ์ดโหลดคอนเทนต์แบบโปร",
     """<div style="width:166px;padding:10px;border-radius:12px;background:#1e293b;position:relative;overflow:hidden;">
        <div style="height:10px;width:65%;border-radius:4px;background:#334155;margin-bottom:8px;"></div>
        <div style="height:10px;width:90%;border-radius:4px;background:#334155;"></div>
        <div class="p-sh" style="position:absolute;inset:0;width:55%;background:linear-gradient(90deg,transparent,rgba(255,255,255,0.22),transparent);left:-60%;"></div>
      </div>""",
     '(el)=>gsap.fromTo(el.querySelector(".p-sh"),{left:"-60%"},{left:"140%",duration:1.1,repeat:-1,ease:"none"})'),

    ("UIL-17", "uilayouts", "UI Layouts · Cards", "Spotlight Hover Cards", "ไฟสปอตไลต์ส่องตามขอบการ์ดโหมดมืดทีละใบ",
     """<div style="display:flex;gap:8px;">
        <div class="p-sp" style="width:52px;height:66px;border-radius:10px;background:#111827;border:1.5px solid #334155;"></div>
        <div class="p-sp" style="width:52px;height:66px;border-radius:10px;background:#111827;border:1.5px solid #334155;"></div>
        <div class="p-sp" style="width:52px;height:66px;border-radius:10px;background:#111827;border:1.5px solid #334155;"></div>
      </div>""",
     '(el)=>gsap.to(el.querySelectorAll(".p-sp"),{borderColor:"#facc15",boxShadow:"0 0 18px rgba(250,204,21,0.45)",stagger:{each:0.35,yoyo:true,repeat:1},duration:0.3,repeat:-1})'),

    ("UIL-18", "uilayouts", "UI Layouts · Grid", "Swapy Drag Grid", "ตารางการ์ดสลับตำแหน่งกันได้แบบสปริงเด้งนุ่ม",
     """<div style="display:flex;gap:10px;">
        <div class="p-sw1" style="width:54px;height:54px;border-radius:12px;background:#f25c2a;display:flex;align-items:center;justify-content:center;font-weight:900;color:#fff;">A</div>
        <div class="p-sw2" style="width:54px;height:54px;border-radius:12px;background:#38bdf8;display:flex;align-items:center;justify-content:center;font-weight:900;color:#0f172a;">B</div>
      </div>""",
     '(el)=>gsap.timeline({repeat:-1,yoyo:true,repeatDelay:0.4}).to(el.querySelector(".p-sw1"),{x:64,duration:0.6,ease:"back.inOut(1.5)"},0).to(el.querySelector(".p-sw2"),{x:-64,duration:0.6,ease:"back.inOut(1.5)"},0)'),

    ("UIL-19", "uilayouts", "UI Layouts · Nav", "Animated Pill Tabs", "แท็บเมนูพร้อมแถบพื้นหลังสไลด์ตามปุ่มที่เลือก",
     """<div style="position:relative;display:flex;gap:4px;padding:4px;border-radius:99px;background:#1e293b;font-size:10px;font-weight:700;">
        <div class="p-tb" style="position:absolute;top:4px;left:4px;width:54px;height:24px;border-radius:99px;background:#6366f1;"></div>
        <span style="position:relative;width:54px;height:24px;display:flex;align-items:center;justify-content:center;">Home</span>
        <span style="position:relative;width:54px;height:24px;display:flex;align-items:center;justify-content:center;">Work</span>
        <span style="position:relative;width:54px;height:24px;display:flex;align-items:center;justify-content:center;">Pro</span>
      </div>""",
     '(el)=>gsap.timeline({repeat:-1}).to(el.querySelector(".p-tb"),{x:58,duration:0.4,delay:0.4,ease:"power2.inOut"}).to(el.querySelector(".p-tb"),{x:116,duration:0.4,delay:0.4,ease:"power2.inOut"}).to(el.querySelector(".p-tb"),{x:0,duration:0.45,delay:0.4,ease:"power2.inOut"})'),

    ("UIL-20", "uilayouts", "UI Layouts · CLI", "Terminal UI Command", "หน้าต่าง Terminal พิมพ์คำสั่งรันโค้ดพร้อมสถานะสำเร็จ",
     """<div style="width:176px;padding:8px 10px;border-radius:10px;background:#090d16;border:1px solid #334155;font-family:monospace;font-size:10px;">
        <div style="color:#94a3b8;">$ npx ui-layouts add</div>
        <div class="p-tm" style="color:#4ade80;margin-top:4px;opacity:0;">✔ Installed in 0.8s</div>
      </div>""",
     '(el)=>gsap.timeline({repeat:-1,repeatDelay:0.6}).to(el.querySelector(".p-tm"),{opacity:1,duration:0.25,delay:0.45})'),

    ("UIL-21", "uilayouts", "UI Layouts · Type", "Split Text Reveal", "ตัวอักษรแยกคำสไลด์ขึ้นทีละตัวแบบ Smooth Easing",
     """<div style="display:flex;gap:3px;overflow:hidden;font-size:20px;font-weight:900;color:#fff;">
        <span class="p-ch">S</span><span class="p-ch">M</span><span class="p-ch">O</span><span class="p-ch">O</span><span class="p-ch">T</span><span class="p-ch">H</span>
      </div>""",
     '(el)=>gsap.fromTo(el.querySelectorAll(".p-ch"),{y:28,opacity:0},{y:0,opacity:1,stagger:0.06,duration:0.45,repeat:-1,repeatDelay:0.6,ease:"back.out(1.7)"})'),

    ("UIL-22", "uilayouts", "UI Layouts · Steps", "Timeline Scroll Steps", "เส้นไทม์ไลน์แนวตั้งไล่จุดไฮไลต์ทีละขั้นตอน",
     """<div style="display:flex;flex-direction:column;gap:10px;position:relative;padding-left:18px;font-size:11px;font-weight:700;">
        <div style="position:absolute;left:5px;top:6px;bottom:6px;width:2px;background:#334155;"></div>
        <div class="p-st" style="position:relative;"><span style="position:absolute;left:-17px;top:2px;width:10px;height:10px;border-radius:50%;background:#38bdf8;"></span>01. Plan</div>
        <div class="p-st" style="position:relative;"><span style="position:absolute;left:-17px;top:2px;width:10px;height:10px;border-radius:50%;background:#a855f7;"></span>02. Animate</div>
        <div class="p-st" style="position:relative;"><span style="position:absolute;left:-17px;top:2px;width:10px;height:10px;border-radius:50%;background:#4ade80;"></span>03. Export</div>
      </div>""",
     '(el)=>gsap.fromTo(el.querySelectorAll(".p-st"),{opacity:0.3,x:-6},{opacity:1,x:0,stagger:0.25,duration:0.35,repeat:-1,repeatDelay:0.5})'),

    ("UIL-23", "uilayouts", "UI Layouts · Type", "Typewriter Caret Headline", "หัวข้อพิมพ์ดีดทีละตัวพร้อมเคอร์เซอร์กะพริบ",
     """<div style="font-family:monospace;font-size:15px;font-weight:800;color:#facc15;display:flex;align-items:center;"><span class="p-tw" style="overflow:hidden;white-space:nowrap;width:0;">Build Faster</span><span style="margin-left:2px;">|</span></div>""",
     '(el)=>gsap.to(el.querySelector(".p-tw"),{width:"112px",duration:1.0,repeat:-1,yoyo:true,repeatDelay:0.4,ease:"steps(12)"})'),

    ("UIL-24", "uilayouts", "UI Layouts · Clock", "Flip Countdown Digits", "นาฬิกาพลิกแผ่นตัวเลขนับถอยหลังสำหรับโปรโมชัน/เปิดตัว",
     """<div style="display:flex;gap:6px;font-family:monospace;font-size:22px;font-weight:900;">
        <div style="padding:8px 10px;border-radius:8px;background:#1e293b;border-bottom:2px solid #000;">09</div>
        <div class="p-fl" style="padding:8px 10px;border-radius:8px;background:#f25c2a;color:#fff;border-bottom:2px solid #9a3412;">59</div>
      </div>""",
     '(el)=>gsap.to(el.querySelector(".p-fl"),{rotateX:-180,duration:0.5,repeat:-1,repeatDelay:0.5,ease:"power2.inOut"})'),

    # --- SMOOTHUI (24) ---
    ("SMU-01", "smoothui", "SmoothUI · AI", "AI Orb Face", "ลูกแก้ว AI เรืองแสงขยับหน้าตามจังหวะพูด/คิด",
     """<div class="p-ob" style="width:66px;height:66px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#38bdf8,#6366f1 60%,#1e1b4b);box-shadow:0 0 28px rgba(99,102,241,0.65);display:flex;align-items:center;justify-content:center;gap:10px;">
        <div class="p-ey" style="width:7px;height:12px;border-radius:99px;background:#fff;"></div>
        <div class="p-ey" style="width:7px;height:12px;border-radius:99px;background:#fff;"></div>
      </div>""",
     '(el)=>gsap.timeline({repeat:-1}).to(el.querySelector(".p-ob"),{y:-6,scale:1.06,duration:0.9,yoyo:true,repeat:1,ease:"sine.inOut"},0).to(el.querySelectorAll(".p-ey"),{scaleY:0.15,duration:0.12,yoyo:true,repeat:1,delay:0.9},0)'),

    ("SMU-02", "smoothui", "SmoothUI · AI", "AI Reasoning Stream", "กล่องแสดงกระบวนการคิดของ AI ไหลลงทีละบรรทัด",
     """<div style="width:174px;padding:9px 11px;border-radius:12px;background:#0f172a;border:1px solid #334155;font-size:10px;line-height:1.6;">
        <div style="color:#a855f7;font-weight:700;">✦ Thinking...</div>
        <div class="p-r" style="color:#cbd5e1;">1. Analyze hook</div>
        <div class="p-r" style="color:#4ade80;">2. Sync 60fps ✓</div>
      </div>""",
     '(el)=>gsap.fromTo(el.querySelectorAll(".p-r"),{opacity:0,y:6},{opacity:1,y:0,stagger:0.35,duration:0.35,repeat:-1,repeatDelay:0.6})'),

    ("SMU-03", "smoothui", "SmoothUI · AI", "AI Branch Switcher", "สลับกิ่งคำตอบ AI ซ้าย-ขวาแบบลื่นไหล",
     """<div style="display:flex;align-items:center;gap:10px;">
        <span style="color:#64748b;">‹</span>
        <div class="p-br" style="padding:7px 14px;border-radius:10px;background:#1e293b;border:1px solid #4ade80;font-size:11px;font-weight:700;color:#bbf7d0;">Draft 2 / 3</div>
        <span style="color:#64748b;">›</span>
      </div>""",
     '(el)=>gsap.fromTo(el.querySelector(".p-br"),{x:18,opacity:0.4},{x:0,opacity:1,duration:0.45,repeat:-1,repeatDelay:0.7,ease:"back.out(1.6)"})'),

    ("SMU-04", "smoothui", "SmoothUI · AI", "AI Context Meter", "เกจวงกลมวัดปริมาณ Context Token วิ่งขึ้นเนียนๆ",
     """<svg width="78" height="78" viewBox="0 0 78 78">
        <circle cx="39" cy="39" r="30" fill="none" stroke="#1e293b" stroke-width="7"/>
        <circle class="p-cm" cx="39" cy="39" r="30" fill="none" stroke="#38bdf8" stroke-width="7" stroke-linecap="round" stroke-dasharray="188" stroke-dashoffset="160" transform="rotate(-90 39 39)"/>
        <text x="39" y="43" text-anchor="middle" fill="#fff" font-size="12" font-weight="800">84%</text>
      </svg>""",
     '(el)=>gsap.to(el.querySelector(".p-cm"),{strokeDashoffset:30,duration:1.2,yoyo:true,repeat:-1,ease:"power2.inOut"})'),

    ("SMU-05", "smoothui", "SmoothUI · Code", "AI Code Diff View", "เทียบโค้ดก่อน-หลังแก้ด้วย AI แถบแดง-เขียวชัดเจน",
     """<div style="width:174px;border-radius:9px;overflow:hidden;font-family:monospace;font-size:10px;border:1px solid #334155;">
        <div style="background:rgba(239,68,68,0.18);color:#fca5a5;padding:5px 8px;">- old_style()</div>
        <div class="p-df" style="background:rgba(34,197,94,0.22);color:#86efac;padding:5px 8px;">+ smooth_motion()</div>
      </div>""",
     '(el)=>gsap.fromTo(el.querySelector(".p-df"),{x:-20,opacity:0},{x:0,opacity:1,duration:0.45,repeat:-1,repeatDelay:0.7})'),

    ("SMU-06", "smoothui", "SmoothUI · AI", "AI Pulse Loader", "วงแหวนโหลด AI เต้นเป็นจังหวะพร้อมแสงฟุ้ง",
     """<div style="position:relative;width:54px;height:54px;display:flex;align-items:center;justify-content:center;">
        <div class="p-pl" style="position:absolute;inset:0;border-radius:50%;border:3px solid #818cf8;"></div>
        <div style="width:22px;height:22px;border-radius:50%;background:linear-gradient(135deg,#818cf8,#ec4899);"></div>
      </div>""",
     '(el)=>gsap.fromTo(el.querySelector(".p-pl"),{scale:0.6,opacity:1},{scale:1.5,opacity:0,duration:1.0,repeat:-1,ease:"power2.out"})'),

    ("SMU-07", "smoothui", "SmoothUI · AI", "AI Tool Call Pill", "แคปซูลแจ้งเตือน AI กำลังเรียกใช้เครื่องมือ + ติ๊กถูก",
     """<div class="p-tc" style="padding:8px 14px;border-radius:99px;background:#1e293b;border:1px solid #22c55e;color:#fff;font-size:11px;font-weight:700;display:flex;align-items:center;gap:6px;"><span style="color:#4ade80;">●</span> render_video()</div>""",
     '(el)=>gsap.to(el.querySelector(".p-tc"),{scale:1.07,boxShadow:"0 0 18px rgba(34,197,94,0.45)",duration:0.7,yoyo:true,repeat:-1,ease:"sine.inOut"})'),

    ("SMU-08", "smoothui", "SmoothUI · Social", "Animated Avatar Group", "กลุ่มรูปโปรไฟล์ผู้ใช้ขยายตัวเรียงซ้อนกันแบบสปริง",
     """<div style="display:flex;align-items:center;">
        <div class="p-av" style="width:32px;height:32px;border-radius:50%;background:#f25c2a;border:2px solid #0c0e13;display:flex;align-items:center;justify-content:center;font-size:13px;">🧑</div>
        <div class="p-av" style="width:32px;height:32px;border-radius:50%;background:#38bdf8;border:2px solid #0c0e13;margin-left:-10px;display:flex;align-items:center;justify-content:center;font-size:13px;">👩</div>
        <div class="p-av" style="width:32px;height:32px;border-radius:50%;background:#4ade80;border:2px solid #0c0e13;margin-left:-10px;display:flex;align-items:center;justify-content:center;font-size:13px;">🧔</div>
      </div>""",
     '(el)=>gsap.to(el.querySelectorAll(".p-av"),{y:-8,scale:1.18,stagger:{each:0.2,yoyo:true,repeat:1},duration:0.3,repeat:-1})'),

    ("SMU-09", "smoothui", "SmoothUI · Flow", "Animated Stepper", "แถบขั้นตอน 1 → 2 → 3 เชื่อมเส้นสีเขียวอัตโนมัติ",
     """<div style="display:flex;align-items:center;gap:6px;">
        <div style="width:24px;height:24px;border-radius:50%;background:#22c55e;color:#fff;font-size:11px;font-weight:800;display:flex;align-items:center;justify-content:center;">1</div>
        <div style="width:34px;height:3px;background:#334155;overflow:hidden;"><div class="p-l1" style="width:0%;height:100%;background:#22c55e;"></div></div>
        <div style="width:24px;height:24px;border-radius:50%;background:#22c55e;color:#fff;font-size:11px;font-weight:800;display:flex;align-items:center;justify-content:center;">2</div>
        <div style="width:34px;height:3px;background:#334155;overflow:hidden;"><div class="p-l2" style="width:0%;height:100%;background:#22c55e;"></div></div>
        <div style="width:24px;height:24px;border-radius:50%;background:#334155;color:#fff;font-size:11px;font-weight:800;display:flex;align-items:center;justify-content:center;">3</div>
      </div>""",
     '(el)=>gsap.timeline({repeat:-1,repeatDelay:0.4}).to(el.querySelector(".p-l1"),{width:"100%",duration:0.45}).to(el.querySelector(".p-l2"),{width:"100%",duration:0.45})'),

    ("SMU-10", "smoothui", "SmoothUI · Tags", "Animated Tag Chips", "ป้ายแท็กเด้งเข้า-ออกพร้อมการจัดเรียง Layout อัตโนมัติ",
     """<div style="display:flex;gap:6px;flex-wrap:wrap;justify-content:center;">
        <span class="p-tg" style="padding:4px 9px;border-radius:99px;background:#f25c2a;color:#fff;font-size:10px;font-weight:700;">#Viral</span>
        <span class="p-tg" style="padding:4px 9px;border-radius:99px;background:#38bdf8;color:#0f172a;font-size:10px;font-weight:700;">#60fps</span>
        <span class="p-tg" style="padding:4px 9px;border-radius:99px;background:#facc15;color:#0f172a;font-size:10px;font-weight:700;">#AI</span>
      </div>""",
     '(el)=>gsap.fromTo(el.querySelectorAll(".p-tg"),{scale:0.4,opacity:0},{scale:1,opacity:1,stagger:0.15,duration:0.35,repeat:-1,repeatDelay:0.6,ease:"back.out(2)"})'),

    ("SMU-11", "smoothui", "SmoothUI · FX", "Aperture Blur Transition", "เปลี่ยนซีนแบบรูรับแสงกล้องเบลอแล้วคมชัดทันที",
     """<div class="p-ap" style="font-size:18px;font-weight:900;color:#fff;letter-spacing:0.06em;">SHARP FOCUS</div>""",
     '(el)=>gsap.fromTo(el.querySelector(".p-ap"),{filter:"blur(10px)",scale:1.2,opacity:0.3},{filter:"blur(0px)",scale:1,opacity:1,duration:0.75,yoyo:true,repeat:-1,repeatDelay:0.4})'),

    ("SMU-12", "smoothui", "SmoothUI · Cards", "App Download Stack", "การ์ดดาวน์โหลดแอปเรียงซ้อนคลี่ออกเป็นพัด",
     """<div style="position:relative;width:130px;height:66px;">
        <div class="p-d1" style="position:absolute;inset:8px;border-radius:10px;background:#334155;"></div>
        <div class="p-d2" style="position:absolute;inset:8px;border-radius:10px;background:#6366f1;"></div>
        <div class="p-d3" style="position:absolute;inset:8px;border-radius:10px;background:#38bdf8;color:#0f172a;font-size:11px;font-weight:800;display:flex;align-items:center;justify-content:center;">App Stack</div>
      </div>""",
     '(el)=>gsap.timeline({repeat:-1,yoyo:true}).to(el.querySelector(".p-d1"),{x:-16,rotation:-10,duration:0.7},0).to(el.querySelector(".p-d3"),{x:16,rotation:10,duration:0.7},0)'),

    ("SMU-13", "smoothui", "SmoothUI · Apple", "Apple Invites Card", "การ์ดเชิญอีเวนต์สไตล์ Apple Invites พื้นหลังกระจกลอย",
     """<div class="p-iv" style="width:116px;height:86px;border-radius:16px;background:linear-gradient(135deg,#ec4899,#f97316);padding:8px;display:flex;flex-direction:column;justify-content:flex-end;box-shadow:0 12px 26px rgba(236,72,153,0.4);">
        <div style="font-size:10px;font-weight:800;color:#fff;">Launch Party</div>
        <div style="font-size:8px;color:rgba(255,255,255,0.85);">DEC 20 · 19:00</div>
      </div>""",
     '(el)=>gsap.to(el.querySelector(".p-iv"),{y:-8,rotateY:12,duration:1.1,yoyo:true,repeat:-1,ease:"sine.inOut"})'),

    ("SMU-14", "smoothui", "SmoothUI · Retro", "Arcade Pixel Burst", "ปุ่มและเอฟเฟกต์พิกเซลสไตล์ตู้อาร์เคดย้อนยุค",
     """<div class="p-px" style="padding:8px 16px;background:#4ade80;color:#052e16;font-family:monospace;font-size:13px;font-weight:900;box-shadow:4px 4px 0 #15803d;">PRESS START</div>""",
     '(el)=>gsap.to(el.querySelector(".p-px"),{y:3,x:3,boxShadow:"1px 1px 0 #15803d",duration:0.25,yoyo:true,repeat:-1,repeatDelay:0.4,ease:"steps(1)"})'),

    ("SMU-15", "smoothui", "SmoothUI · ASCII", "ASCII Live Render", "แปลงกราฟิกเป็นตัวอักษร ASCII เคลื่อนไหวสไตล์แฮกเกอร์",
     """<pre class="p-as" style="font-family:monospace;font-size:10px;line-height:1.15;color:#4ade80;text-shadow:0 0 8px #22c55e;"> .:*+=#%@
:*+=#%@%#
+=#%@%#*+</pre>""",
     '(el)=>gsap.to(el.querySelector(".p-as"),{opacity:0.5,letterSpacing:"2px",duration:0.5,yoyo:true,repeat:-1,ease:"steps(3)"})'),

    ("SMU-16", "smoothui", "SmoothUI · BG", "Aurora Curtain Wave", "ม่านแสงเหนือ Aurora พลิ้วไหวเบื้องหลังข้อความ",
     """<div style="position:relative;width:180px;height:86px;border-radius:12px;background:#070b14;overflow:hidden;display:flex;align-items:center;justify-content:center;">
        <div class="p-au" style="position:absolute;inset:-20px;background:linear-gradient(120deg,transparent,rgba(45,212,191,0.55),rgba(129,140,248,0.55),transparent);filter:blur(16px);"></div>
        <div style="position:relative;font-size:12px;font-weight:800;color:#fff;">AURORA WAVE</div>
      </div>""",
     '(el)=>gsap.fromTo(el.querySelector(".p-au"),{x:-50,skewX:-15},{x:50,skewX:15,duration:1.8,yoyo:true,repeat:-1,ease:"sine.inOut"})'),

    ("SMU-17", "smoothui", "SmoothUI · Type", "Blur Out Up Reveal", "ข้อความลอยขึ้นพร้อมคลายเบลอ Blur-to-Sharp นุ่มมาก",
     """<div class="p-bu" style="font-size:17px;font-weight:900;color:#fff;">Smooth Reveal ✨</div>""",
     '(el)=>gsap.fromTo(el.querySelector(".p-bu"),{y:18,filter:"blur(8px)",opacity:0},{y:0,filter:"blur(0px)",opacity:1,duration:0.7,repeat:-1,repeatDelay:0.7,ease:"power3.out"})'),

    ("SMU-18", "smoothui", "SmoothUI · Glow", "Border Beam Orbit", "ลำแสงวิ่งวนตามขอบการ์ดสี่เหลี่ยมอย่างต่อเนื่อง",
     """<div style="position:relative;padding:2px;border-radius:14px;overflow:hidden;width:162px;height:66px;display:flex;align-items:center;justify-content:center;">
        <div class="p-bb" style="position:absolute;width:220px;height:220px;background:conic-gradient(from 0deg,transparent 0 260deg,#facc15 310deg,#a855f7 360deg);"></div>
        <div style="position:relative;inset:0;width:100%;height:100%;border-radius:12px;background:#0f172a;display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:800;color:#fff;">BORDER BEAM</div>
      </div>""",
     '(el)=>gsap.to(el.querySelector(".p-bb"),{rotation:360,duration:2.0,repeat:-1,ease:"none"})'),

    ("SMU-19", "smoothui", "SmoothUI · Type", "Bottom-Up Letters", "ตัวอักษรโผล่ขึ้นจากเส้นตัดด้านล่างทีละตัวแบบ Editorial",
     """<div style="overflow:hidden;height:28px;display:flex;gap:2px;font-size:20px;font-weight:900;color:#facc15;">
        <span class="p-bl">S</span><span class="p-bl">T</span><span class="p-bl">U</span><span class="p-bl">D</span><span class="p-bl">I</span><span class="p-bl">O</span>
      </div>""",
     '(el)=>gsap.fromTo(el.querySelectorAll(".p-bl"),{y:30},{y:0,stagger:0.06,duration:0.45,repeat:-1,repeatDelay:0.7,ease:"power3.out"})'),

    ("SMU-20", "smoothui", "SmoothUI · Music", "Breakable Vinyl Disc", "แผ่นเสียงไวนิลหมุนเล่นเพลงพร้อมลูกเล่นเด้ง",
     """<div class="p-vn" style="width:68px;height:68px;border-radius:50%;background:repeating-radial-gradient(#111 0 4px,#262626 4px 6px);border:2px solid #404040;display:flex;align-items:center;justify-content:center;">
        <div style="width:22px;height:22px;border-radius:50%;background:#ec4899;border:4px solid #111;"></div>
      </div>""",
     '(el)=>gsap.to(el.querySelector(".p-vn"),{rotation:360,duration:2.4,repeat:-1,ease:"none"})'),

    ("SMU-21", "smoothui", "SmoothUI · Deck", "Card Swipe Deck", "สำรับการ์ดปัดซ้าย-ขวาเหมือน Tinder/Story Deck",
     """<div style="position:relative;width:96px;height:74px;">
        <div style="position:absolute;inset:0;border-radius:12px;background:#334155;transform:rotate(-5deg);"></div>
        <div class="p-sw" style="position:absolute;inset:0;border-radius:12px;background:linear-gradient(135deg,#f25c2a,#f59e0b);display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:800;color:#fff;">SWIPE →</div>
      </div>""",
     '(el)=>gsap.timeline({repeat:-1,repeatDelay:0.3}).to(el.querySelector(".p-sw"),{x:46,rotation:16,opacity:0,duration:0.55,ease:"power2.in"}).set(el.querySelector(".p-sw"),{x:0,rotation:0,opacity:1})'),

    ("SMU-22", "smoothui", "SmoothUI · FX", "Chroma Blur Transition", "เปลี่ยนฉากแบบเบลอแยกสี Chromatic Aberration",
     """<div style="position:relative;font-size:18px;font-weight:900;">
        <span class="p-c1" style="position:absolute;left:0;color:#06b6d4;opacity:0.75;">CHROMA</span>
        <span class="p-c2" style="position:absolute;left:0;color:#ec4899;opacity:0.75;">CHROMA</span>
        <span style="position:relative;color:#fff;">CHROMA</span>
      </div>""",
     '(el)=>gsap.timeline({repeat:-1,yoyo:true}).to(el.querySelector(".p-c1"),{x:-5,filter:"blur(2px)",duration:0.45},0).to(el.querySelector(".p-c2"),{x:5,filter:"blur(2px)",duration:0.45},0)'),

    ("SMU-23", "smoothui", "SmoothUI · Button", "Clip Corners Button", "ปุ่มตัดมุมไซไฟพร้อมแอนิเมชันกรอบขยายตอนกด",
     """<div class="p-cb" style="padding:9px 18px;background:#38bdf8;color:#0f172a;font-size:12px;font-weight:900;clip-path:polygon(10px 0,100% 0,100% calc(100% - 10px),calc(100% - 10px) 100%,0 100%,0 10px);">CYBER ACTION</div>""",
     '(el)=>gsap.to(el.querySelector(".p-cb"),{scale:1.08,backgroundColor:"#facc15",duration:0.65,yoyo:true,repeat:-1,ease:"sine.inOut"})'),

    ("SMU-24", "smoothui", "SmoothUI · Data", "Contribution Heatmap", "ตารางกราฟ Heatmap สีเขียวไล่ระดับแบบ GitHub",
     """<div style="display:grid;grid-template-columns:repeat(6,13px);gap:4px;">""" +
     "".join([f'<div class="p-hm" style="width:13px;height:13px;border-radius:3px;background:{["#1e293b","#14532d","#15803d","#22c55e","#4ade80"][(i*3)%5]};"></div>' for i in range(18)]) +
     """</div>""",
     '(el)=>gsap.to(el.querySelectorAll(".p-hm"),{scale:1.25,stagger:{amount:0.7,from:"random"},duration:0.25,yoyo:true,repeat:-1})'),
]

lines = ["// Real preview cards for 132 Doorless Explainer Video styles + 24 UI Layouts + 24 SmoothUI"]
lines.append("window.PACK_ITEMS = [")

for it in exp_items:
    slug = it["slug"]
    html = (
        f'<div class="exp-real" style="position:relative;width:100%;height:100%;overflow:hidden;">'
        f'<img src="explainer-cards/{slug}.webp" alt="{it["title"]}" loading="lazy" '
        f'style="width:100%;height:100%;object-fit:cover;display:block;transition:transform 0.35s ease;" />'
        f'<button class="demo-play-btn" data-demo="doorless-docs/demos/{slug}/index.html" data-title="{it["title"]}" '
        f'style="position:absolute;bottom:10px;left:10px;z-index:12;background:rgba(12,14,19,0.86);color:#facc15;'
        f'border:1px solid rgba(250,204,21,0.55);border-radius:8px;padding:4px 9px;font-size:11px;font-weight:700;cursor:pointer;">▶ ดูเดโมจริง</button>'
        f'</div>'
    )
    anim = '(el)=>{const img=el.querySelector("img");return gsap.to(img,{scale:1.07,duration:3.5,yoyo:true,repeat:-1,ease:"sine.inOut"});}'
    lines.append(
        f'  {{id:{json.dumps(it["id"])},cat:"explainer",tag:{json.dumps(it["tag"])},title:{json.dumps(it["title"])},desc:{json.dumps(it["desc"])},stageClass:"full-bleed",html:{json.dumps(html)},animate:{anim}}},'
    )

for uid, cat, tag, title, desc, html, anim in REAL_UI_PREVIEWS:
    lines.append(
        f'  {{id:{json.dumps(uid)},cat:{json.dumps(cat)},tag:{json.dumps(tag)},title:{json.dumps(title)},desc:{json.dumps(desc)},stageClass:"",html:{json.dumps(html)},animate:{anim}}},'
    )

lines.append("];")
out_path = pathlib.Path("/Users/dovyqwe/video-agent/motion-picker/packs-132-ui.js")
out_path.write_text("\n".join(lines) + "\n", encoding="utf-8")
print(f"Wrote {out_path}: {len(exp_items)} REAL Explainer cards + {len(REAL_UI_PREVIEWS)} REAL UI previews")
