// src/GEditorStandalone.js — dynamic import, CRA-safe
import React, { useEffect, useRef, useState } from "react";
import "grapesjs/dist/css/grapes.min.css"; // 必须：没有这行 UI 不显示

export default function GEditorStandalone() {
  const hostRef = useRef(null);
  const [ok, setOk] = useState(false);

  useEffect(() => {
    if (!hostRef.current) return;
    let editor, mounted = true;

    (async () => {
      try {
        const grapesjs = (await import("grapesjs")).default;
        if (!mounted) return;
        editor = grapesjs.init({
          container: hostRef.current,   // 直接传 DOM 节点最稳
          height: "100vh",
          fromElement: false,
          storageManager: false,
          components: `
            <section style="padding:40px;text-align:center">
              <h1>Hello GrapesJS 👋</h1>
              <p>Drag something from the left when plugins are enabled.</p>
            </section>
          `,
        });
        setOk(true);
      } catch (e) {
        console.error("GrapesJS init failed:", e);
      }
    })();

    return () => { mounted = false; editor && editor.destroy?.(); };
  }, []);

  return (
    <div
      id="gjs"
      ref={hostRef}
      style={{
        height: "100vh",
        position: "relative",
        zIndex: 0,          // 避免被你的 header/main 覆盖
        background: ok ? "transparent" : "#fff"
      }}
    />
  );
}
