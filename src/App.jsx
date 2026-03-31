import { useState } from "react";
import heroImg from "./assets/my.jpg";
import "./App.css";
// Thay đổi cách import tại đây:
import MyComponent from "./Component/MyProject-card.jsx";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <section id="center">
        <div className="hero">
          <img
            src={heroImg}
            className="base"
            width="100%"
            height="200"
            alt=""
          />
        </div>
        <div>
          <h1> PHAN THANH THÀNH</h1>
          <p>Ngày sinh: 15/02/2002</p>
          <p>Quê quán: quảng trị</p>
          <p> Lớp : k24tt</p>
        </div>
      </section>
      <section id="next-steps">
        <div id="docs">
          <h2>SỞ THÍCH</h2>
          <p>- Chơi game</p>
          <p>- nghe nhạc</p>
          <p>- xem phim</p>
        </div>
        <div id="social">
          <h2>Liên hệ</h2>
          <ul className="hot-line">
            <li>
              <a
                href="https://www.facebook.com/phan.thanh.thanh.52207"
                target="_blank"
              >
                Facebook
              </a>
            </li>
            <li>
              <p id="phone">SĐT 0397986215 </p>
            </li>
            <li>
              <a href="https://www.instagram.com/quai878/" target="_blank">
                Instagram
              </a>
            </li>
          </ul>
        </div>
      </section>
      <section>
        <ul className="shop">
          <li>
            <article className="project-card">
              {/* Viết hoa chữ cái đầu của Component */}
              <MyComponent
                title="sản phẩm"
                role="dragon link engine"
                description=" draw engine"
              />
            </article>
          </li>

          <li>
            <article className="project-card">
              {/* Viết hoa chữ cái đầu của Component */}
              <MyComponent
                title="sản phẩm 2"
                role="dragon link engine"
                description=" draw engine"
              />
            </article>
          </li>

          <li>
            <article className="project-card">
              {/* Viết hoa chữ cái đầu của Component */}
              <MyComponent
                title="sản phẩm 3"
                role="dragon link engine"
                description=" draw engine"
              />
            </article>
          </li>
        </ul>
      </section>
    </>
  );
}

export default App;
