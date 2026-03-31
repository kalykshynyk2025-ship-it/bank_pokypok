export const questScenario = {
  title: "Банк покупок",
  brand: "Калык шынык",
  levels: [
    {
      level: 1,
      key: "spirit_of_entrance",
      name: "Дух входа",
      description: "Главный вход ТЦ",
      task: "Найди 3 предмета светло-зелёного цвета",
      proof: "Фото",
      qrHint: "QR с приветствием от бренда"
    },
    {
      level: 2,
      key: "code_of_ancestors",
      name: "Код предков",
      description: "Любой этаж рядом с декором",
      task: "Найди узор, похожий на марийский орнамент",
      proof: "Фото + ответ",
      question: "Что символизирует этот знак?"
    },
    {
      level: 3,
      key: "living_space",
      name: "Живое пространство",
      description: "Партнёрский магазин",
      task: "Сними видео до 10 сек: “Я в Банке покупок”",
      proof: "Видео",
      qrHint: "QR у кассы"
    },
    {
      level: 4,
      key: "human_connection",
      name: "Связь людей",
      description: "Любая зона ТЦ",
      task: "Сделай совместное фото с другим участником",
      proof: "Фото"
    },
    {
      level: 5,
      key: "knowledge_trial",
      name: "Испытание знания",
      description: "Финальная зона",
      task: "Ответь, что означает бренд “Калык шынык”",
      proof: "Ответ",
      qrHint: "Финальный QR"
    }
  ],
  reward: ["Сумка", "Игрушка", "Украшение", "Открытка"],
  payments: ["VTB Pay", "Sber Pay"]
};
