// very small romaji -> hiragana converter for common combos
const map: Record<string,string> = {
  "a":"あ","i":"い","u":"う","e":"え","o":"お",
  "ka":"か","ki":"き","ku":"く","ke":"け","ko":"こ",
  "sa":"さ","shi":"し","si":"し","su":"す","se":"せ","so":"そ",
  "ta":"た","chi":"ち","ti":"ち","tsu":"つ","tu":"つ","te":"て","to":"と",
  "na":"な","ni":"に","nu":"ぬ","ne":"ね","no":"の",
  "ha":"は","hi":"ひ","fu":"ふ","hu":"ふ","he":"へ","ho":"ほ",
  "ma":"ま","mi":"み","mu":"む","me":"め","mo":"も",
  "ya":"や","yu":"ゆ","yo":"よ",
  "ra":"ら","ri":"り","ru":"る","re":"れ","ro":"ろ",
  "wa":"わ","wo":"を","n":"ん",
  "ga":"が","gi":"ぎ","gu":"ぐ","ge":"げ","go":"ご",
  "za":"ざ","ji":"じ","zu":"ず","ze":"ぜ","zo":"ぞ",
  "da":"だ","de":"で","do":"ど",
  "ba":"ば","bi":"び","bu":"ぶ","be":"べ","bo":"ぼ",
  "pa":"ぱ","pi":"ぴ","pu":"ぷ","pe":"ぺ","po":"ぽ",
  "kya":"きゃ","kyu":"きゅ","kyo":"きょ",
  "sha":"しゃ","shu":"しゅ","sho":"しょ",
  "cha":"ちゃ","chu":"ちゅ","cho":"ちょ",
  "nya":"にゃ","nyu":"にゅ","nyo":"にょ",
  "hya":"ひゃ","hyu":"ひゅ","hyo":"ひょ",
  "mya":"みゃ","myu":"みゅ","myo":"みょ",
  "rya":"りゃ","ryu":"りゅ","ryo":"りょ",
  "gya":"ぎゃ","gyu":"ぎゅ","gyo":"ぎょ",
  "bya":"びゃ","byu":"びゅ","byo":"びょ",
  "pya":"ぴゃ","pyu":"ぴゅ","pyo":"ぴょ"
};

export function romajiToKana(s: string){
  s = s.toLowerCase();
  let out = "";
  while(s.length>0){
    // handle double consonant
    if(s.length>1 && s[0]===s[1] && /[bcdfghjklmpqrstvwxyz]/.test(s[0])){
      out += 'っ'; s = s.slice(1); continue;
    }
    // try longest match up to 3 chars
    let matched = false;
    for(let l=3;l>=1;l--){
      const part = s.slice(0,l);
      if(map[part]){ out += map[part]; s = s.slice(l); matched=true; break; }
    }
    if(!matched){ // unknown char -> consume one
      s = s.slice(1);
    }
  }
  return out;
}
