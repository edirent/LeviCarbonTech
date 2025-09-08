// src/pages/Docs.jsx — ClimaX Docs (Carbon Credit RWA)
import React from "react";
import { Link } from "react-router-dom";
import "../App.css";
import pipelineImg from "../assets/pipeline.png";

const FlowChart = () => (
  <div className="flow">
    <img 
      src={pipelineImg} 
      alt="ClimaX Carbon Credit RWA Flow" 
      className="flow__img"
    />
  </div>
);

export default function Docs() {
  return (
    <div className="page">
      <header className="nav">
        <div className="container nav__row">
          <Link className="brand" to="/">
            <span className="brand__dot">c</span>
            <span className="brand__text">ClimaX</span>
          </Link>
          <nav className="nav__links">
            <Link className="nav__link" to="/">Home</Link>
            <a className="nav__link" href="#stages">Stages</a>
            <a className="nav__link" href="#contact">Contact</a>
          </nav>
          <a className="btn btn--primary nav__cta" href="mailto:edirentzhang@gmail.com">Contact</a>
        </div>
      </header>

      <main>
        <section className="section">
          <div className="container">
            <h1 className="doc__title">Carbon Credit RWA — End-to-End Playbook</h1>
            <p className="doc__lead">
              从境内 CCER 低成本收购，到香港 SPV 桥接，再到 SPV 发行碳信用 RWA / 绿色债券并对接全球 ESG 资金，形成合规与资本效率兼顾的跨境链路。
            </p>
          </div>
        </section>

        <section className="section" aria-labelledby="flow">
          <div className="container">
            <h2 id="flow" className="doc__h2">流程图（Overview）</h2>
            <FlowChart />
          </div>
        </section>

        <section id="stages" className="section section--muted">
          <div className="container doc__grid4">
            <article className="doc__card">
              <h3>Stage 1 — CCER Acquisition</h3>
              <ul>
                <li>从境内新能源、煤炭企业或国企收购 CCER</li>
                <li>国内价格低、流动性不足</li>
                <li>直接跨境受限，需结构化设计</li>
              </ul>
            </article>
            <article className="doc__card">
              <h3>Stage 2 — Rights Transfer → 香港 SPV</h3>
              <ul>
                <li>注册 SPV 并签署《收益权转让协议》/《碳中和合作协议》</li>
                <li>将未来 3–5 年 CCER 收益权转移至 SPV</li>
                <li>实现境内资产 → 境外金融工具的合规映射</li>
              </ul>
            </article>
            <article className="doc__card">
              <h3>Stage 3 — SPV Issues RWA</h3>
              <ul>
                <li>以收益权为底层资产，发行碳信用 RWA Token / 绿色债券</li>
                <li>对标 Verra / Gold Standard 国际标准</li>
                <li>在 Core Climate、链上市场、绿色债券平台挂牌</li>
              </ul>
            </article>
            <article className="doc__card">
              <h3>Stage 4 — Global Capital Access</h3>
              <ul>
                <li>目标客户：跨国企业/国际 ESG 基金</li>
                <li>用于 ESG/碳中和合规，促进资金回流</li>
                <li>境内低买 → 境外高卖，套利与规模化</li>
              </ul>
            </article>
          </div>
        </section>

        <section id="contact" className="section">
          <div className="container">
            <h2 className="doc__h2">Contact</h2>
            <p className="doc__lead">
              业务合作与对接：<a href="mailto:edirentzhang@gmail.com">edirentzhang@gmail.com</a>
            </p>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer__row">
          <p>© {new Date().getFullYear()} ClimaX. All rights reserved.</p>
          <div className="footer__links">
            <a href="mailto:edirentzhang@gmail.com">Contact: edirentzhang@gmail.com</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
