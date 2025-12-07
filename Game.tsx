import React, { useEffect, useRef, useState } from "react";
import { getRandomText } from "../utils/textUtils";
import { romajiToKana } from "../utils/romaji";
import ParticleLayer from "./ParticleLayer";
import Leaderboard from "./Leaderboard";

type Mode = 'time30'|'time60'|'infinite';
export default function Game(){
  const [target, setTarget] = useState(getRandomText());
  const [input, setInput] = useState('');
  const [score, setScore] = useState(0);
  const [started, setStarted] = useState(false);
  const [timeLeft, setTimeLeft] = useState(60);
  const [mode, setMode] = useState<Mode>('time60');
  const [accuracy, setAccuracy] = useState(100);
  const [typed, setTyped] = useState(0);
  const [correctChars, setCorrectChars] = useState(0);
  const [showParticles, setShowParticles] = useState(false);
  const [romajiMode, setRomajiMode] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement|null>(null);
  const inputRef = useRef<HTMLInputElement|null>(null);

  useEffect(()=>{ if(started && mode !== 'infinite'){
    const id = setInterval(()=> setTimeLeft(t=>{ if(t<=1){ finishRound(); clearInterval(id); return 0;} return t-1; }), 1000);
    return ()=>clearInterval(id);
  }},[started, mode]);

  useEffect(()=>{ // focus input on mount
    inputRef.current?.focus();
  },[]);

  function startRound(){
    setStarted(true);
    setTimeLeft(mode === 'time30' ? 30 : mode === 'time60' ? 60 : 9999);
    setScore(0); setTyped(0); setCorrectChars(0); setAccuracy(100);
    setTarget(getRandomText());
    setInput('');
    setShowParticles(false);
  }

  function finishRound(){
    setStarted(false);
    // record scoreboard via custom event; Leaderboard component listens
    const wpm = Math.round((correctChars/5) / ((mode==='infinite'? 1 : ((mode==='time30'?30:60))/60)));
    window.dispatchEvent(new CustomEvent('game:finish',{detail:{score,wpm}}));
  }

  function handleChange(vorig: string){
    let v = vorig;
    if(romajiMode){
      v = romajiToKana(vorig);
    }
    setInput(vorig); // keep raw input for display
    setTyped(t=>t+1);
    // compare
    let correct = 0;
    for(let i=0;i<v.length;i++){
      if(v[i] && v[i] === target[i]) correct++;
    }
    setCorrectChars(correct);
    const acc = Math.round((correct / Math.max(1, v.length)) * 100);
    setAccuracy(isNaN(acc)?100:acc);

    if(v === target){
      setScore(s=>s+10);
      setShowParticles(true);
      setTimeout(()=> setShowParticles(false), 900);
      setTarget(getRandomText());
      setInput('');
    }
  }

  const renderColored = () => {
    const v = romajiMode ? romajiToKana(input) : input;
    return target.split('').map((c,i)=> {
      if(!v[i]) return <span key={i}>{c}</span>;
      return v[i]===c? <span key={i} className="correct">{c}</span> : <span key={i} className="wrong">{c}</span>
    });
  };

  const wpm = Math.round((correctChars/5) / ( ( ( (mode==='time30'?30: mode==='time60'?60:60) - timeLeft) / 60 ) || 1 ));

  return (<div style={{marginTop:18}}>
    <div style={{display:'flex',gap:12,alignItems:'center'}}>
      <div style={{flex:1}}>
        <div className="preview">{renderColored()}</div>
        <div className="row">
          <input ref={inputRef} className="input-area" value={input} onChange={e=>{ if(!started) startRound(); handleChange(e.target.value); }} placeholder={romajiMode? 'ローマ字で入力...' : '直接入力...'} />
        </div>
      </div>
      <div style={{width:260}}>
        <div className="card" style={{padding:12}}>
          <div className="stat">Score: <strong>{score}</strong></div>
          <div className="stat">WPM: <strong>{wpm}</strong></div>
          <div className="stat">Accuracy: <strong>{accuracy}%</strong></div>
          <div className="stat">Time Left: <strong>{mode==='infinite' ? '-' : timeLeft+'s'}</strong></div>
          <div style={{marginTop:12,display:'flex',gap:8,flexWrap:'wrap'}}>
            <button className="btn" onClick={()=> setMode('time30')}>30s</button>
            <button className="btn" onClick={()=> setMode('time60')}>60s</button>
            <button className="btn" onClick={()=> setMode('infinite')}>Endless</button>
            <button className="btn" onClick={()=>{ setRomajiMode(m=>!m); }}>Romaji: {romajiMode? 'ON':'OFF'}</button>
            <button className="btn" onClick={startRound}>Start</button>
            <button className="btn" onClick={()=>{ setStarted(false); window.dispatchEvent(new CustomEvent('game:finish',{detail:{score,wpm:Math.round(wpm)}})); }}>Finish</button>
          </div>
        </div>
        <Leaderboard />
      </div>
    </div>
    <div className="canvas-layer" style={{height:0}}>
      <ParticleLayer active={showParticles} />
    </div>
  </div>);
}
