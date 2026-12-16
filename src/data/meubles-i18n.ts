// Traductions des fiches meubles (le français est dans meubles.json)
import meubles from './meubles.json';
import { prix, type Lang } from '../i18n';

type Trad = { nom: string; materiau: string; description: string };

export const categories: Record<string, Record<Lang, string>> = {
  Tout: { fr: 'Tout', en: 'All', ja: 'すべて' },
  Cabinets: { fr: 'Cabinets', en: 'Cabinets', ja: '小箪笥' },
  Coffres: { fr: 'Coffres', en: 'Chests', ja: '櫃' },
  Commodes: { fr: 'Commodes', en: 'Dressers', ja: '箪笥' },
  Tables: { fr: 'Tables', en: 'Tables', ja: '卓' },
  Objets: { fr: 'Objets', en: 'Objects', ja: '小物' },
};

const en: Record<string, Trad> = {
  'kodansu-makie': { nom: 'Makie kodansu', materiau: 'Black lacquer and gold powder, brass fittings', description: 'A small two-door cabinet in gold lacquer. Behind the doors, six drawers of different sizes, one of which only opens once the others are closed.' },
  'kodansu-oiseaux': { nom: 'Kodansu with birds', materiau: 'Black lacquer, makie birds', description: 'A low cabinet with a side door, decorated with birds and flowering branches. It sits on a console or at the foot of a futon.' },
  'funa-dansu': { nom: 'Funa-dansu', materiau: 'Zelkova and wrought iron', description: 'The sea captains’ chest of the Sea of Japan. Heavy and bound in iron, it kept papers and coins, and floated if the ship went down.' },
  'funa-dansu-sado': { nom: 'Sado funa-dansu', materiau: 'Paulownia and zelkova, pierced fittings', description: 'The Sado Island version, with fittings cut into wave patterns. A trick lock closes the small inner box.' },
  'coffre-pivoines': { nom: 'Peony chest', materiau: 'Red lacquer, gilded peonies', description: 'A lidded chest for ceremonial linen, covered in golden peonies on red lacquer.' },
  'nidan-dansu': { nom: 'Nidan-dansu', materiau: 'Black lacquer, brass handles and corners', description: 'A low two-drawer dresser, made to be stacked on a second one. The handles fold down for transport.' },
  'isho-dansu': { nom: 'Isho-dansu', materiau: 'Solid paulownia, blackened iron fittings', description: 'The great kimono dresser: two sliding doors on top, seven drawers below. Light, rot-proof paulownia keeps fabrics safe from damp.' },
  'kuruma-dansu': { nom: 'Kuruma-dansu', materiau: 'Zelkova, iron fittings, oak wheels', description: 'The wheeled tansu of Edo merchants, rolled outside in case of fire. A sliding slatted door hides two drawers.' },
  'coffre-cartouche': { nom: 'Cartouche chest', materiau: 'Carved red lacquer', description: 'A front-opening chest in carved lacquer: travellers on donkeys in a cartouche, surrounded by magnolias, peonies and butterflies.' },
  'table-basse-makie': { nom: 'Makie low table', materiau: 'Black and gold lacquer, curved legs', description: 'A small floor table for tea or writing. Its golden top shows a mountain landscape by the water.' },
  'table-a-tiroir': { nom: 'Table with drawer', materiau: 'Carved red lacquer', description: 'A tall two-tier side table with a drawer hidden under the first top. Every side is carved with figures in a landscape.' },
  'paravent-de-bureau': { nom: 'Desk screen', materiau: 'Blue and white porcelain', description: 'A small screen set beside the inkstone to shield it from the wind. A dragon flies over the Wedded Rocks of Futamigaura.' },
};

const ja: Record<string, Trad> = {
  'kodansu-makie': { nom: '蒔絵の小箪笥', materiau: '黒漆と金粉、真鍮金具', description: '金蒔絵の両開きの小箪笥。扉の奥には大きさの異なる六つの引き出しがあり、そのうち一つは他をすべて閉めたときにだけ開きます。' },
  'kodansu-oiseaux': { nom: '花鳥の小箪笥', materiau: '黒漆、蒔絵の鳥', description: '横に扉のある低い箪笥で、鳥と花の枝が描かれています。棚の上や布団の足元に置けます。' },
  'funa-dansu': { nom: '船箪笥', materiau: '欅と鍛鉄', description: '日本海の船頭たちの箪笥。重く鉄で固められ、書類や金を収め、船が沈んでも浮いたといいます。' },
  'funa-dansu-sado': { nom: '佐渡の船箪笥', materiau: '桐と欅、透かし金具', description: '佐渡島の船箪笥で、金具は波の模様に切り抜かれています。内側の小箱は仕掛け錠で閉じられます。' },
  'coffre-pivoines': { nom: '牡丹の櫃', materiau: '朱漆、金の牡丹', description: '儀式用の布を収めた蓋付きの櫃。朱漆の地一面に金の牡丹が描かれています。' },
  'nidan-dansu': { nom: '二段箪笥', materiau: '黒漆、真鍮の取っ手と角金具', description: 'もう一段を重ねて使うための、二つの引き出しを持つ低い箪笥。取っ手は運ぶときに倒せます。' },
  'isho-dansu': { nom: '衣装箪笥', materiau: '桐の無垢材、黒鉄金具', description: '着物のための大きな箪笥。上に引き戸が二枚、下に引き出しが七つ。軽くて腐りにくい桐が湿気から布を守ります。' },
  'kuruma-dansu': { nom: '車箪笥', materiau: '欅、鉄金具、樫の車輪', description: '江戸の商人が火事のときに外へ押し出した車付きの箪笥。格子の引き戸の奥に引き出しが二つあります。' },
  'coffre-cartouche': { nom: '彫漆の櫃', materiau: '彫漆（朱）', description: '前開きの彫漆の櫃。枠の中には驢馬に乗った旅人、まわりには木蓮、牡丹、蝶が彫られています。' },
  'table-basse-makie': { nom: '蒔絵の座卓', materiau: '黒漆と金、猫脚', description: 'お茶や書き物のための小さな座卓。金の天板には水辺の山の景色が描かれています。' },
  'table-a-tiroir': { nom: '引き出し付きの卓', materiau: '彫漆（朱）', description: '二段の天板を持つ背の高い脇卓で、一段目の下に引き出しが隠れています。各面に山水人物が彫られています。' },
  'paravent-de-bureau': { nom: '硯屏', materiau: '染付磁器', description: '風から硯を守るために傍らに置いた小さな衝立。二見浦の夫婦岩の上を龍が舞っています。' },
};

// Dimensions « L 52 × P 34 × H 40 cm » selon la langue
const dims = (lang: Lang, d: string) => {
  if (lang === 'fr') return d;
  const [l, p, h] = [...d.matchAll(/\d+/g)].map((x) => x[0]);
  return lang === 'en' ? `W ${l} × D ${p} × H ${h} cm` : `幅${l} × 奥行${p} × 高さ${h} cm`;
};

export const meublesEn = (lang: Lang) =>
  meubles.map((m) => {
    const t = lang === 'en' ? en[m.slug] : lang === 'ja' ? ja[m.slug] : null;
    return {
      ...m,
      ...(t ?? {}),
      categorieLabel: categories[m.categorie][lang],
      dimensions: dims(lang, m.dimensions),
      prixTexte: prix(lang, m.prix),
    };
  });
