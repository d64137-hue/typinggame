import React, { useState } from "react";
import { CONFIG } from "../config";
export default function Gate({ onUnlock }: { onUnlock: ()=>void }){
  const [pw, setPw] = useState("");
  const [err, setErr] = useState("");
  const tryUnlock = ()=>{
    if(pw === CONFIG.password){ onUnlock(); return; }
    setErr("パスワードが違います。src/config.ts を編集して変更できます。");
  };
  return (<div style={{minHeight:'100vh',display:'flex',alignItems:'center',justifyContent:'center'}}>
    <div style={{width:420,background:'#071027',padding:28,borderRadius:14,boxShadow:'8px 8px 30px rgba(0,0,0,0.6)'}}>
      <h2 style={{margin:0}}>このゲームは保護されています</h2>
      <p className="small">リンクを知っている人だけが入れます。パスワードを入力してください。</p>
      <input className="input-area" value={pw} onChange={e=>setPw(e.target.value)} placeholder="パスワード" />
      <div style={{display:'flex',gap:8,marginTop:10}}>
        <button className="btn" onClick={tryUnlock}>入る</button>
      </div>
      {err && <p style={{color:'#ff9b9b'}}>{err}</p>}
      <p className="small" style={{marginTop:12}}>デフォルトパスワードは <strong>{CONFIG.password}</strong> です。変更は <code>src/config.ts</code>.</p>
    </div>
  </div>);
}
