const texts = [
  "いんたーねっとでじたるあぶりけーしょん",
  "ぷろぐらみんぐはたのしい",
  "ちゃっとじーぴーてぃー",
  "にほんごたいぴんぐげーむ",
  "げーむかいはつはおもしろい",
  "きょうはいいてんきですね",
  "にほんごのたいぴんぐをれんしゅうしよう",
  "ぷろぐらむをかくことはたのしい"
];
export function getRandomText(){ return texts[Math.floor(Math.random()*texts.length)]; }
