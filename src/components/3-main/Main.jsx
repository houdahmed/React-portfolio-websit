import React from "react";
import "./main.css";

export default function Main() {
  return (
    <main className="flex">
      <section className=" flex  left-section">
        <button className="active">all projects</button>
        <button>HTML & CSS</button>
        <button> JavaScript</button>
        <button> Python</button>
        <button>React & MUI</button>
      </section>

      <section className="flex right-section">
        {["aa", "bb", "cc", "dd",'dd'].map((item) => {
          return (
            <article key={item} className=" card">
              <img width={266} src="./1.jpg" alt="" />

              <div style={{ width: "266px" }} className="box">
                <h1 className="title">landing page</h1>
                <p className="sub-title">
                  I’m Ali Houdaifa, a software designer and entrepreneur based
                  in Chlef City. I’m the founder and CEO of Planetaria, where we
                  develop technologies that empower
                </p>
                <div className="flex icons">
                  <div style={{ gap: "11px" }} className="flex">
                    <div className="icon-link"></div>
                    <div className="icon-github"></div>
                  </div>
                  <a className="link flex" href="">
                    more
                    <span
                      style={{ alignSelf: "end" }}
                      className="icon-arrow-right"
                    ></span>
                  </a>
                </div>
              </div>
            </article>
          );
        })}
      </section>
    </main>
  );
}
