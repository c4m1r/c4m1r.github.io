import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Power, Eye, EyeOff } from 'lucide-react';
import { useApp } from '../../contexts/useApp';
import { verifyAccountPassword } from '../../domain/auth/credentials';
import { getSessionAccount, setSessionAccount, type SessionAccountName } from '../../domain/auth/session';
import { getActiveBootProfileId } from '../bootProfile';
import { getSelectedEditionId } from '../../shells/os/osEditions';
import { preloadThemeAssets } from '../bootPreload';
import { isServerSession, windowsSessionKind } from './sessionModel';
import avatar from '../winxp/assets/user.gif';
import defaultAvatar from '../winxp/assets/avatars/user4.png';
import vistaBackground from '../vista/assets/wallpaper-aero.jpg';
import vistaFrame from '../vista/assets/user-frame.png';
import vistaLogo from '../vista/assets/logon-logo-white.png';
import eightBackground from '../win8/assets/wallpaper.jpg';
import tenBackground from '../../content/pictures/wallpapers/windows/win10-lockscreen.jpg';
import elevenBackground from '../win11/assets/wallpaper.jpg';
import './windows-session.css';

function useSessionAppearance() {
  const { theme, language, setMode } = useApp();
  const profile = getActiveBootProfileId();
  const kind = windowsSessionKind(theme, profile);
  const server = isServerSession(profile);
  const ru = language === 'ru';
  const eightEdition = kind === 'win8' ? getSelectedEditionId(profile ?? 'win8') : '';
  const is81 = eightEdition.startsWith('v81-');
  const name = profile === 'server2003' ? 'Windows Server 2003' : profile === 'server2008' ? 'Windows Server 2008' : profile === 'server2012' ? 'Windows Server 2012' : profile === 'server2016' ? 'Windows Server 2016' : profile === 'server2019' ? 'Windows Server 2019' : kind === 'vista' ? 'Windows Vista' : kind === 'win8' ? (is81 ? 'Windows 8.1' : 'Windows 8') : kind === 'win10' ? 'Windows 10' : kind === 'win11' ? 'Windows 11' : 'Windows';
  const background = kind === 'vista' ? vistaBackground : kind === 'win8' ? eightBackground : kind === 'win11' ? elevenBackground : tenBackground;
  const original = kind === 'win8' && !server ? (is81 ? 'win81-lock.jpg' : 'win8-lock.png') : kind === 'win11' ? 'win11-lock.jpg' : '';
  const backgroundImage = original ? `url(/session-assets/${original}), url(${background})` : `url(${background})`;
  return { theme, language, setMode, kind, server, ru, name, backgroundImage };
}

function WindowsMark({ legacy = false }: { legacy?: boolean }) {
  return <svg className="native-windows-mark" viewBox="0 0 120 100" aria-hidden="true">
    {legacy ? <g><path fill="#e94228" d="M9 15Q31 4 54 17L47 53Q25 40 2 50Z"/><path fill="#80b53b" d="M63 20Q87 33 113 18L106 54Q82 68 56 55Z"/><path fill="#3997d7" d="M0 59Q23 49 45 62L38 94Q17 83 0 91Z"/><path fill="#f7be2b" d="M54 64Q80 78 104 64L97 97Q74 108 47 96Z"/></g> : <g fill="currentColor"><path d="M0 13L54 5V47H0Z"/><path d="M59 4L120 0V47H59Z"/><path d="M0 53H54V95L0 87Z"/><path d="M59 53H120V100L59 96Z"/></g>}
  </svg>;
}

function Spinner() {
  return <span className="native-session-spinner" aria-hidden="true">{Array.from({length:5},(_,i)=><i key={i} style={{animationDelay: `${i * .14}s`}} />)}</span>;
}

export function NativeWindowsBoot({ onComplete }: { onComplete: () => void }) {
  const { kind, name } = useSessionAppearance();
  const done = useRef(false);
  const callback = useRef(onComplete); callback.current = onComplete;
  const complete = useRef<() => void>(() => undefined);
  complete.current = () => {
    if (done.current) return;
    done.current = true;
    if (kind === 'win11') { const audio = new Audio('/session-assets/win11-boot.m4a'); audio.volume = 0.5; void audio.play().catch(() => undefined); }
    callback.current();
  };
  useEffect(() => {
    const finish = () => complete.current();
    const timer = window.setTimeout(finish, 4400);
    const key = (event: KeyboardEvent) => { if (['Enter',' ','Escape'].includes(event.key)) { event.preventDefault(); finish(); } };
    window.addEventListener('keydown', key);
    return () => { window.clearTimeout(timer); window.removeEventListener('keydown',key); };
  }, []);
  const finish = () => complete.current();
  return <div className={`native-windows-boot native-windows-boot--${kind}`} role="status" aria-label={name} onClick={finish}>
    <div className="native-boot-logo">{kind === 'win11' ? <svg className="native-windows-mark" viewBox="0 0 100 100" aria-hidden="true"><g fill="currentColor"><rect width="48" height="48"/><rect x="52" width="48" height="48"/><rect y="52" width="48" height="48"/><rect x="52" y="52" width="48" height="48"/></g></svg> : <WindowsMark legacy={kind === 'server2003'}/>}
    {kind === 'server2003' && <div className="native-server-brand"><small>Microsoft</small><strong>Windows Server 2003</strong></div>}</div>
    {kind === 'server2003' ? <div className="native-server-progress"><i/><i/><i/></div> : <div className="native-boot-spinner"><Spinner/></div>}
    {kind === 'server2003' && <span className="native-boot-copyright">Copyright © Microsoft Corporation</span>}
  </div>;
}

function AccountPicture({ account, kind }: { account: SessionAccountName; kind: string }) {
  const classic = kind === 'vista';
  return <span className={`native-account-picture ${classic?'native-account-picture--vista':''}`} style={classic?{backgroundImage:`url(${vistaFrame})`}:undefined}>
    {account === 'C4m1r' || classic ? <img src={account==='C4m1r'?avatar:defaultAvatar} alt=""/> : <svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="35" r="18" fill="currentColor"/><path d="M15 90V80a35 30 0 0 1 70 0v10Z" fill="currentColor"/></svg>}
  </span>;
}
const ACCOUNTS: SessionAccountName[] = ['User','C4m1r'];

export function NativeWindowsLogin({ onLogin }: { onLogin: () => void }) {
  const { kind, server, name, backgroundImage, language, ru, setMode, theme } = useSessionAppearance();
  const metro = kind === 'win8';
  const vista = kind === 'vista';
  const classic = kind === 'server2003';
  const [locked, setLocked] = useState(!vista && !classic || server);
  const [selected, setSelected] = useState<SessionAccountName | null>(classic ? 'User' : metro || vista ? null : getSessionAccount());
  const [password,setPassword] = useState('');
  const [error,setError] = useState('');
  const [revealed,setRevealed] = useState(false);
  const [power,setPower] = useState(false);
  const [now,setNow] = useState(new Date());
  const submitted = useRef(false);
  useEffect(()=>{void preloadThemeAssets(theme);},[theme]);
  useEffect(()=>{const timer=window.setInterval(()=>setNow(new Date()),1000);return()=>window.clearInterval(timer);},[]);
  useEffect(()=>{
    if (!locked) return;
    const key = (e: KeyboardEvent) => {
      if ((!server && !['Shift','Control','Alt','Meta'].includes(e.key)) || (server && ((e.ctrlKey && e.altKey && e.key === 'Delete') || e.key === 'Enter'))) {
        e.preventDefault();setLocked(false);
      }
    };
    window.addEventListener('keydown',key);
    return()=>window.removeEventListener('keydown',key);
  },[locked,server]);
  const choose = (account: SessionAccountName | null) => {setSelected(account);setError('');setPassword('');setRevealed(false);};
  const signIn = (account: SessionAccountName) => {
    if(submitted.current)return;
    if(account==='C4m1r'&&!verifyAccountPassword('c4m1r',password)){setError(ru?'Неверный пароль. Повторите попытку.':'The password is incorrect. Try again.');setPassword('');return;}
    submitted.current=true;setSessionAccount(account);onLogin();
  };
  const form = (account: SessionAccountName) => <form className="native-signin-form" onSubmit={e=>{e.preventDefault();signIn(account);}}>
    {account==='C4m1r'?<div className="native-password-row"><input autoFocus type={revealed?'text':'password'} aria-label={ru?'Пароль':'Password'} placeholder={ru?'Пароль':'Password'} value={password} onChange={e=>{setPassword(e.target.value);setError('');}}/><button type="button" aria-label={ru?'Показать пароль':'Show password'} onPointerDown={()=>setRevealed(true)} onPointerUp={()=>setRevealed(false)} onPointerLeave={()=>setRevealed(false)} onKeyDown={e=>{if(e.key===' ')setRevealed(true);}} onKeyUp={()=>setRevealed(false)}>{revealed?<EyeOff size={16}/>:<Eye size={16}/>}</button><button type="submit" aria-label={ru?'Войти':'Sign in'}><ArrowRight size={18}/></button></div>:<button type="submit" className="native-signin-button">{ru?'Войти':'Sign in'}</button>}
    {error&&<p role="alert" className="native-signin-error">{error}</p>}
  </form>;
  if (classic) return <div className="native-server-classic"><section className="native-classic-dialog"><header>{locked?(ru?'Добро пожаловать в Windows':'Welcome to Windows'):(ru?'Вход в Windows':'Log On to Windows')}</header><div className="native-classic-brand"><WindowsMark legacy/><div>Microsoft<strong>Windows Server 2003</strong></div></div>
    {locked?<div className="native-classic-body"><p>{ru?'Для входа нажмите Ctrl+Alt+Delete.':'Press Ctrl+Alt+Delete to log on.'}</p><button type="button" onClick={()=>{setLocked(false);choose('User');}}>Ctrl+Alt+Delete</button></div>:<form className="native-classic-body" onSubmit={e=>{e.preventDefault();signIn(selected??'User');}}><label>{ru?'Пользователь:':'User name:'}<select value={selected??'User'} onChange={e=>choose(e.target.value as SessionAccountName)}>{ACCOUNTS.map(a=><option key={a}>{a}</option>)}</select></label><label>{ru?'Пароль:':'Password:'}<input type="password" disabled={selected!=='C4m1r'} value={password} onChange={e=>setPassword(e.target.value)}/></label><label>{ru?'Вход в:':'Log on to:'}<span>(this computer)</span></label>{error&&<p role="alert">{error}</p>}<footer><button type="submit">OK</button><button type="button" onClick={()=>setLocked(true)}>{ru?'Отмена':'Cancel'}</button><button type="button" onClick={()=>setMode('poweroff')}>{ru?'Выключить':'Shut Down...'}</button></footer></form>}</section></div>;
  if (locked) return <div className={`native-session native-session--${kind} native-session--locked`} style={{backgroundImage}}>
    <button type="button" className="native-lock-dismiss" onClick={()=>setLocked(false)} aria-label={server?'Ctrl+Alt+Delete':ru?'Перейти ко входу':'Open sign-in'}>
      {server?<span className="native-secure-notice">{ru?'Нажмите Ctrl+Alt+Delete для входа':'Press Ctrl+Alt+Delete to sign in'}</span>:<span className="native-lock-time"><strong>{now.toLocaleTimeString(language,{hour:'2-digit',minute:'2-digit'})}</strong><span>{now.toLocaleDateString(language,{weekday:'long',month:'long',day:'numeric'})}</span></span>}
    </button>{server&&<span className="native-session-brand">{name}</span>}</div>;
  return <div className={`native-session native-session--${kind} native-session--signin`} style={metro?undefined:{backgroundImage}}>
    <main className="native-session-center">
      {(metro||vista)&&!selected?<div className="native-account-picker">{metro&&<h1>{ru?'Выберите пользователя':'Choose a user'}</h1>}<div className="native-account-tiles">{ACCOUNTS.map(account=><button type="button" key={account} onClick={()=>{if(account==='User')signIn(account);else choose(account);}}><AccountPicture account={account} kind={kind}/><span>{account}</span></button>)}</div></div>:<div className="native-account-selected">
        {(metro||vista)&&<button type="button" className="native-account-back" aria-label={ru?'Другие пользователи':'Other users'} onClick={()=>choose(null)}><ArrowLeft size={25}/></button>}
        <AccountPicture account={selected??'User'} kind={kind}/><div className="native-selected-details"><h1>{selected??'User'}</h1>{form(selected??'User')}</div>
      </div>}
    </main>
    {!metro&&!vista&&<nav className="native-account-list" aria-label={ru?'Пользователи':'Users'}>{ACCOUNTS.map(account=><button type="button" key={account} aria-pressed={account===selected} onClick={()=>choose(account)}><AccountPicture account={account} kind={kind}/>{account}</button>)}</nav>}
    {(vista||server)&&<span className="native-session-brand">{vista&&<img src={vistaLogo} alt=""/>}{server?name:''}</span>}
    <div className="native-session-power">{power&&<div className="native-power-menu"><button type="button" onClick={()=>setMode('bios')}>{ru?'Перезагрузка':'Restart'}</button><button type="button" onClick={()=>setMode('poweroff')}>{ru?'Завершение работы':'Shut down'}</button></div>}<button type="button" aria-label={ru?'Питание':'Power'} aria-expanded={power} onClick={()=>setPower(v=>!v)}><Power size={23}/></button></div>
  </div>;
}

export function NativeWindowsStatus({ onComplete, mode = 'welcome' }: { onComplete:()=>void; mode?:'welcome'|'logoff'|'shutdown' }) {
  const { kind, backgroundImage, theme, ru, name, server }=useSessionAppearance();
  const account=getSessionAccount();
  const callback=useRef(onComplete);callback.current=onComplete;
  useEffect(()=>{
    let cancelled=false;
    const timer=window.setTimeout(()=>{const ready=mode==='welcome'?preloadThemeAssets(theme):Promise.resolve();void ready.then(()=>{if(!cancelled)callback.current();});},mode==='welcome'?2200:1800);
    return()=>{cancelled=true;window.clearTimeout(timer);};
  },[theme,mode]);
  const message=mode==='welcome'?(ru?'Добро пожаловать':'Welcome'):mode==='shutdown'?(ru?'Завершение работы':'Shutting down'):(ru?'Выход из системы':'Signing out');
  if(kind==='server2003')return <div className="native-server-classic"><section className="native-classic-dialog"><header>{name}</header><div className="native-classic-body"><p>{message}...</p><progress/></div></section></div>;
  return <div className={`native-session native-session--${kind} native-session--signin native-session--status`} style={kind==='win8'?undefined:{backgroundImage}} role="status"><main className="native-session-center"><div className="native-account-selected">{mode==='welcome'&&<AccountPicture account={account} kind={kind}/>}<div className="native-selected-details">{mode==='welcome'&&<h1>{account}</h1>}<div className="native-status-message"><Spinner/>{message}</div></div></div></main>{server&&<span className="native-session-brand">{name}</span>}</div>;
}
