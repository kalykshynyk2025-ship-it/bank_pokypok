import React, { useMemo, useState } from "react";
import { questScenario } from "./questScenario";
import { translations } from "./translations";

const products = [
  { id: 1, name: "Сумка бренда", price: "1 200 ₽" },
  { id: 2, name: "Игрушка “Марийский символ”", price: "650 ₽" },
  { id: 3, name: "Украшение “Калык”", price: "990 ₽" }
];

export default function App() {
  const [page, setPage] = useState("home");
  const [language, setLanguage] = useState("ru");
  const [currentLevel, setCurrentLevel] = useState(1);
  const [showPayment, setShowPayment] = useState(false);

  const t = useMemo(() => translations[language], [language]);

  const nextLevel = () => {
    setCurrentLevel((prev) => Math.min(prev + 1, questScenario.levels.length));
  };

  return (
    <div className="app">
      <header className="hero">
        <h1>{t.appTitle}</h1>
        <p>{t.appSubtitle}</p>
        <div className="language-switcher">
          <label>{t.language}:</label>
          <select value={language} onChange={(e) => setLanguage(e.target.value)}>
            <option value="ru">RU</option>
            <option value="en">EN</option>
            <option value="mar">MAR</option>
          </select>
        </div>
      </header>

      <nav className="nav">
        <button onClick={() => setPage("home")}>{t.home}</button>
        <button onClick={() => setPage("shop")}>{t.shop}</button>
        <button onClick={() => setPage("quest")}>{t.quest}</button>
        <button onClick={() => setPage("profile")}>{t.profile}</button>
      </nav>

      {page === "home" && (
        <Home
          t={t}
          goShop={() => setPage("shop")}
          goQuest={() => setPage("quest")}
        />
      )}

      {page === "shop" && (
        <Shop
          t={t}
          products={products}
          payments={questScenario.payments}
          showPayment={showPayment}
          setShowPayment={setShowPayment}
        />
      )}

      {page === "quest" && (
        <Quest
          t={t}
          currentLevel={currentLevel}
          nextLevel={nextLevel}
        />
      )}

      {page === "profile" && (
        <Profile t={t} currentLevel={currentLevel} language={language} />
      )}
    </div>
  );
}

function Home({ t, goShop, goQuest }) {
  return (
    <section className="panel">
      <div className="cta-grid">
        <button className="cta primary" onClick={goShop}>{t.buyProduct}</button>
        <button className="cta secondary" onClick={goQuest}>{t.startQuest}</button>
      </div>
    </section>
  );
}

function Shop({ t, products, payments, showPayment, setShowPayment }) {
  return (
    <section className="panel">
      <h2>{t.shop}</h2>
      <div className="cards">
        {products.map((product) => (
          <article className="card" key={product.id}>
            <h3>{product.name}</h3>
            <p>{product.price}</p>
            <button onClick={() => setShowPayment(true)}>{t.buy}</button>
            <small>{t.freeThroughQuest}</small>
          </article>
        ))}
      </div>

      {showPayment && (
        <div className="payment-box">
          <h3>{t.paymentTitle}</h3>
          <p>{t.paymentHint}</p>
          <div className="pay-methods">
            {payments.map((method) => (
              <button key={method}>{method}</button>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}

function Quest({ t, currentLevel, nextLevel }) {
  const levelData = questScenario.levels[currentLevel - 1];
  const percent = (currentLevel / questScenario.levels.length) * 100;

  return (
    <section className="panel">
      <h2>{t.quest}</h2>
      <p>{t.progress}: {currentLevel}/{questScenario.levels.length}</p>
      <div className="progress-wrap">
        <div className="progress-bar" style={{ width: `${percent}%` }} />
      </div>

      <article className="task-card">
        <h3>{levelData.name}</h3>
        <p><strong>Локация:</strong> {levelData.description}</p>
        <p><strong>Задание:</strong> {levelData.task}</p>
        {levelData.qrHint && <p><strong>QR:</strong> {levelData.qrHint}</p>}
        <p><strong>Подтверждение:</strong> {levelData.proof}</p>
        <div className="actions">
          <button>{t.scanQR}</button>
          <button>{t.upload}</button>
          {levelData.question && <button>{t.answer}</button>}
          <button onClick={nextLevel} disabled={currentLevel >= questScenario.levels.length}>
            {currentLevel >= questScenario.levels.length ? t.completed : t.inProgress}
          </button>
        </div>
      </article>
    </section>
  );
}

function Profile({ t, currentLevel, language }) {
  const reward =
    currentLevel >= 5
      ? "Сумка / Украшение"
      : currentLevel >= 3
      ? "Игрушка"
      : "Открытка";

  return (
    <section className="panel">
      <h2>{t.profile}</h2>
      <p>{t.profileHint}</p>
      <p>{t.progress}: {currentLevel}/5</p>
      <p>{t.reward}: {reward}</p>
      <p>{t.language}: {language.toUpperCase()}</p>
    </section>
  );
}
