import React, { useEffect, useState } from "react";
import Gate from "./components/Gate";
import Game from "./components/Game";
import { CONFIG } from "./config";
export default function App(){
  const [unlocked, setUnlocked] = useState<boolean>(false);
  useEffect(()=>{ // simple gate: check session
    const ok = sessionStorage.getItem("typing-game-unlocked");
    if(ok === "1") setUnlocked(true);
  },[]);
  if(!unlocked){
    return <Gate onUnlock={()=>{ sessionStorage.setItem("typing-game-unlocked","1"); setUnlocked(true); }} />;
  }
  return (
    <div className="app">
      <div className="card" style={{width:980}}>
        <div className="header">
          <div>
            <div className="title">Neo Typing — 日本語タイピングゲーム</div>
            <div className="small">ネオモーフィズムデザイン・ローカルランキング対応</div>
          </div>
          <div className="controls">
            <div className="small">Password: <strong>{CONFIG.password}</strong></div>
          </div>
        </div>
        <Game />
      </div>
    </div>
  );
}
