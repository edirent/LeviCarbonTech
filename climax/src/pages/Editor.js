import React, { useEffect, useRef } from "react";
import grapesjs from "grapesjs";
import "grapesjs/dist/css/grapes.min.css";
import "grapesjs-preset-webpage";
import "grapesjs-plugin-export";

export default function Editor() {
  const editorRef = useRef(null);

  useEffect(() => {
    if (!editorRef.current) {
      editorRef.current = grapesjs.init({
        container: "#gjs",
        height: "100vh",
        fromElement: false,
        components: `<h1>Hello ${document.title}</h1><p>Edit me!</p>`,
        plugins: ["gjs-preset-webpage", "gjs-plugin-export"],
      });
    }
  }, []);

  return <div id="gjs" />;
}
