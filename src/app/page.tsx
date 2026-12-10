import { DailyEffects, LocalDate } from "./daily-effects";

export default function HomePage() {
  return (
    <DailyEffects>
      <main className="page">
        <header className="reveal">
          <div>
            <p className="eyebrow">给生活留一点空间</p>
            <h1>早上好。</h1>
          </div>
          <LocalDate />
        </header>

        <section className="hero glass reveal" aria-labelledby="today-title">
          <div className="pill"><span className="dot" aria-hidden="true" />今天</div>
          <div className="hero-copy">
            <h2 id="today-title">今天，慢一点也很好。</h2>
            <p>把重要的事放在心上，也给自己留一点空白。其他的，明天再说。</p>
          </div>
          <div className="hero-foot">
            <div className="summary"><strong>18°</strong><span>晴间多云</span></div>
            <span>4 件小事 · 6 个习惯 · 一句好心情</span>
          </div>
        </section>

        <section className="grid" aria-label="今日概览">
          <article className="card glass weather reveal">
            <div><p className="label">天气</p><p className="temp">18°</p></div>
            <div className="weather-foot">
              <div className="note">午后阳光正好。<br />最高 21° · 最低 12°</div>
              <span className="sun" aria-label="晴天" />
            </div>
          </article>

          <article className="card glass tasks reveal">
            <p className="label">今天要做</p>
            <div className="task-list">
              <div className="task done"><span className="check" aria-hidden="true" /><span className="task-name">早晨散步</span><time className="task-time">08:10</time></div>
              <div className="task"><span className="check" aria-hidden="true" /><span className="task-name">回复两条消息</span><time className="task-time">11:30</time></div>
              <div className="task"><span className="check" aria-hidden="true" /><span className="task-name">买些新鲜食材</span><time className="task-time">17:40</time></div>
              <div className="task"><span className="check" aria-hidden="true" /><span className="task-name">读书二十分钟</span><time className="task-time">晚上</time></div>
            </div>
          </article>

          <article className="card glass habits reveal">
            <p className="label">日常习惯</p>
            <div className="habit-grid">
              <div className="habit"><strong>6</strong><span>杯水</span></div>
              <div className="habit"><strong>4.8k</strong><span>步</span></div>
              <div className="habit"><strong>32m</strong><span>远离屏幕</span></div>
              <div className="habit"><strong>20m</strong><span>阅读</span></div>
              <div className="habit"><strong>10m</strong><span>拉伸</span></div>
              <div className="habit"><strong>5m</strong><span>冥想</span></div>
            </div>
          </article>

          <article className="card glass quote reveal">
            <div>
              <p className="label">给今天的一句话</p>
              <blockquote>“生活的大部分，就藏在平凡的日子里。”</blockquote>
            </div>
            <cite>— 写给今天的自己</cite>
          </article>
        </section>

        <footer className="reveal"><span>日常 · 让每一天多一点从容。</span><span>好好过今天。</span></footer>
      </main>
    </DailyEffects>
  );
}
