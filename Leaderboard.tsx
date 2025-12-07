import React, { useEffect, useState } from "react";
import { CONFIG } from '../config';
type Entry = {name:string,score:number,wpm:number,date:string};
export default function Leaderboard(){
  const [list, setList] = useState<Entry[]>([]);
  useEffect(()=>{ const raw = localStorage.getItem('typing-game:leaderboard'); if(raw) setList(JSON.parse(raw)); },[]);
  useEffect(()=>{ function onFinish(e:any){
    const {score,wpm} = e.detail;
    const name = prompt('スコアを保存します。名前を入力してください（最大10文字）','匿名') || '匿名';
    const entry = {name: name.slice(0,10), score: score||0, wpm: wpm||0, date: new Date().toLocaleString()};
    const newList = [entry, ...list].sort((a,b)=>b.score-a.score).slice(0,CONFIG.leaderboardMax);
    setList(newList); localStorage.setItem('typing-game:leaderboard', JSON.stringify(newList));
  }
  window.addEventListener('game:finish', onFinish as any);
  return ()=> window.removeEventListener('game:finish', onFinish as any);
  },[list]);

  return (<div style={{marginTop:12}} className="leaderboard">
    <div style={{fontWeight:700}}>Leaderboard</div>
    <ol>
      {list.length===0 && <li className="small">No entries yet</li>}
      {list.map((e,i)=>(<li key={i}><strong>{e.name}</strong> — {e.score}pt / {e.wpm} WPM <span className="small">({e.date})</span></li>))}
    </ol>
  </div>);
}
