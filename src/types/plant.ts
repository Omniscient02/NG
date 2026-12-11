/**
 * 🌱 Что мы знаем о каждом растении.
 *
 * Это «анкета» растения: список полей, которые можно заполнить.
 * Знак ? после названия поля значит «необязательно».
 * Правило: заполняем поле только если сведения проверены.
 * Нет проверенных данных — поле пустое, и в приложении его не видно.
 */

/** Насколько можно доверять сведениям. */
export type Verification =
  | "verified" // проверено по научному или официальному источнику
  | "needs_review" // источник есть, но нужно перепроверить
  | "unverified"; // источник не подтверждён

/** Откуда взяты сведения. */
export type Source = {
  title: string; // название: книга, статья, сайт
  url?: string; // ссылка, если есть
  checkedAt?: string; // когда проверяли, например "2026-12-11"
  verification: Verification;
};

/** Охранный статус: в какой «красной» книге или списке значится растение. */
export type ConservationStatus = {
  /** "red_book_kz" — Красная книга Казахстана, "iucn" — Красный список МСОП. */
  list: "red_book_kz" | "iucn";
  /** Категория точно как в источнике, например "EN". */
  category: string;
  source: Source;
};

/** Фотография растения. Чужие фото — только с автором и лицензией. */
export type PlantPhoto = {
  uri: string;
  author: string;
  license: string; // например "CC BY-SA 4.0"
  sourceUrl?: string;
};

export type Plant = {
  id: string; // короткое имя латиницей, например "tulipa-greigii"
  nameRu: string;
  nameKk?: string;
  scientificName: string; // латинское название
  family?: string; // семейство

  photo?: PlantPhoto; // главное фото
  morePhotos?: PlantPhoto[];

  shortDescription: string; // пара предложений для каталога
  description?: string;
  appearance?: string; // как выглядит
  /** Где растёт — только области и регионы, без точных координат, чтобы растение не нашли и не сорвали. */
  distribution?: string;
  habitat?: string; // где любит расти: степь, горы, пустыня
  floweringPeriod?: string; // когда цветёт

  statuses: ConservationStatus[];
  threats?: string; // почему его становится меньше
  protection?: string; // как его охраняют

  sources: Source[];
};
