// src/pages/EditorImport.js
import React, { useEffect, useRef, useState } from "react";
import grapesjs from "grapesjs";
import "grapesjs/dist/css/grapes.min.css";
import "grapesjs-preset-webpage";
import "grapesjs-plugin-export";

export default function EditorImport() {
  const hostRef = useRef(null);
  const [editor, setEditor] = useState(null);

  useEffect(() => {
    let ed;
    (async () => {
      // 1) 加载 build 后的静态首页
      const HOME = "http://localhost:5050/index.html";
      let html = await (await fetch(HOME)).text();

      // 2) 注入 <base> 让相对路径（CSS/图片/字体）在编辑器里也能正确解析
      html = html.replace("<head>", `<head><base href="http://localhost:5050/">`);

      // 3) 初始化编辑器，塞入完整 HTML
      ed = grapesjs.init({
        container: hostRef.current,
        height: "100vh",
        fromElement: false,
        components: html,
        storageManager: false,
        plugins: ["gjs-preset-webpage", "gjs-plugin-export"],
      });

      // 4) 把外链 CSS 拉进编辑器（便于可视化改样式）
      const hrefs = [...html.matchAll(/<link[^>]+rel=["']stylesheet["'][^>]*href=["']([^"']+)["']/g)].map(m => m[1]);
      for (const href of hrefs) {
        try {
          const abs = new URL(href, "http://localhost:5050").toString();
          const css = await (await fetch(abs)).text();
          ed.Css.addRules(css);
        } catch (e) {
          console.warn("CSS load failed:", href, e);
        }
      }

      setEditor(ed);
    })();
    return () => { editor?.destroy?.(); };
    // eslint-disable-next-line
  }, []);

  const handleExport = () => {
    if (!editor) return;
    const html = editor.getHtml();
    const css  = editor.getCss();
    console.log({ html, css });
    alert("已在控制台输出 getHtml()/getCss()，把它们合并回你的源码/样式。也可用菜单里的 Export 下载 zip。");
  };

  return (
    <>
      <div style={{padding:"8px",borderBottom:"1px solid #eee"}}>
        <button onClick={handleExport}>导出 HTML/CSS（控制台查看或菜单 Export）</button>
      </div>
      <div ref={hostRef} style={{ height: "calc(100vh - 44px)" }} />
    </>
  );
}
