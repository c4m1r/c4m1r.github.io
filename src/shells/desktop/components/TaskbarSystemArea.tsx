import { useEffect, useMemo, useState, type ReactNode, type RefObject } from 'react';
import { Bell, BellOff, Bluetooth, BluetoothOff, Moon, MoonStar, Plane, Settings, Sun, Volume2, VolumeX, Wifi, WifiOff, Zap, ZapOff } from 'lucide-react';
import { type Language } from '../../../i18n/translations';
import { type ThemeId } from '../../../contexts/appContextTypes';
import { useApp } from '../../../contexts/useApp';
import { SystemActionMenu } from '../../../system/actions/SystemActionMenu';
import { ensureCalendarEvents, getCalendarEventsForDate, moveCalendarMonth, selectCalendarDate, useCalendarCenter } from '../../../apps/calendar/calendarCenter';
import { getHolidaysForDate, getHolidayTitle, isSelectedCountryWeekend, isMakeupWorkday, NATIONAL_COUNTRIES, useLabourCountries } from '../../../apps/calendar/nationalCalendars';

export interface TaskbarSystemAreaProps {
  language: Language;
  isXpFamily: boolean;
  trayRef: RefObject<HTMLDivElement>;
  volumeLevel: number;
  showVolumePanel: boolean;
  showNotificationPanel: boolean;
  showSystemActionMenu: boolean;
  onVolumeToggle: () => void;
  onNotificationToggle: () => void;
  onSystemActionToggle: () => void;
  onVolumeLevelChange: (level: number) => void;
  isFullscreen: boolean;
  onFullscreenToggle: () => void;
  time: Date;
  volumeIconSrc: string;
  muteIconSrc: string;
  fullscreenIconSrc?: string;
  notificationIconSrc?: string;
  trayExpandIconSrc?: string;
  onOpenCalendar?: () => void;
  /** Input-language indicator; in the tray it sits at the left edge, before the other tray icons. */
  languageSlot?: ReactNode;
  /** Screen brightness (0-100), shown as a slider in the Windows 10/11 action center; it dims the whole screen like a real backlight. */
  brightness?: number;
  onBrightnessChange?: (value: number) => void;
  /** Opens Control Panel from the action center's "All settings" row. */
  onOpenControlPanel?: () => void;
}

interface TrayLabels {
  fullscreen: string;
  exitFullscreen: string;
  volume: string;
  notifications: string;
  noNotifications: string;
  systemActions: string;
  showHidden: string;
  hideHidden: string;
  dateTime: string;
  today: string;
  previousMonth: string;
  nextMonth: string;
  actionCenter: string;
  wifi: string;
  sound: string;
  airplaneMode: string;
  bluetooth: string;
  nightLight: string;
  batterySaver: string;
  focusAssist: string;
  allSettings: string;
  brightness: string;
  manageNotifications: string;
  on: string;
  off: string;
}

const TRAY_LABELS: Partial<Record<Language, TrayLabels>> & Pick<Record<Language, TrayLabels>, 'en' | 'ru'> = {
  en: { fullscreen: 'Fullscreen', exitFullscreen: 'Exit Fullscreen', volume: 'Volume', notifications: 'Notifications', noNotifications: 'No new notifications', systemActions: 'System Actions', showHidden: 'Show hidden icons', hideHidden: 'Hide hidden icons', dateTime: 'Date and Time', today: 'Today', previousMonth: 'Previous month', nextMonth: 'Next month' , actionCenter: 'Action Center', wifi: 'Wi-Fi', sound: 'Sound', airplaneMode: 'Airplane mode', bluetooth: 'Bluetooth', nightLight: 'Night light', batterySaver: 'Battery saver', focusAssist: 'Focus assist', allSettings: 'All settings', brightness: 'Brightness', manageNotifications: 'Manage notifications', on: 'On', off: 'Off'},
  ru: { fullscreen: 'Полноэкранный режим', exitFullscreen: 'Выйти из полноэкранного режима', volume: 'Громкость', notifications: 'Уведомления', noNotifications: 'Нет новых уведомлений', systemActions: 'Системные действия', showHidden: 'Показать скрытые значки', hideHidden: 'Скрыть значки', dateTime: 'Дата и время', today: 'Сегодня', previousMonth: 'Предыдущий месяц', nextMonth: 'Следующий месяц' , actionCenter: 'Центр уведомлений', wifi: 'Wi-Fi', sound: 'Звук', airplaneMode: 'Режим «в самолёте»', bluetooth: 'Bluetooth', nightLight: 'Ночной свет', batterySaver: 'Экономия заряда', focusAssist: 'Фокусировка внимания', allSettings: 'Все параметры', brightness: 'Яркость', manageNotifications: 'Параметры уведомлений', on: 'Вкл.', off: 'Выкл.'},
  fr: { fullscreen: 'Plein écran', exitFullscreen: 'Quitter le plein écran', volume: 'Volume', notifications: 'Notifications', noNotifications: 'Aucune nouvelle notification', systemActions: 'Actions système', showHidden: 'Afficher les icônes masquées', hideHidden: 'Masquer les icônes', dateTime: 'Date et heure', today: 'Aujourd’hui', previousMonth: 'Mois précédent', nextMonth: 'Mois suivant' , actionCenter: 'Centre de maintenance', wifi: 'Wi-Fi', sound: 'Son', airplaneMode: 'Mode Avion', bluetooth: 'Bluetooth', nightLight: 'Éclairage nocturne', batterySaver: 'Mode économie d’énergie', focusAssist: 'Assistant de concentration', allSettings: 'Tous les paramètres', brightness: 'Luminosité', manageNotifications: 'Gérer les notifications', on: 'Activé', off: 'Désactivé'},
  es: { fullscreen: 'Pantalla completa', exitFullscreen: 'Salir de pantalla completa', volume: 'Volumen', notifications: 'Notificaciones', noNotifications: 'No hay notificaciones nuevas', systemActions: 'Acciones del sistema', showHidden: 'Mostrar iconos ocultos', hideHidden: 'Ocultar iconos', dateTime: 'Fecha y hora', today: 'Hoy', previousMonth: 'Mes anterior', nextMonth: 'Mes siguiente' , actionCenter: 'Centro de actividades', wifi: 'Wi-Fi', sound: 'Sonido', airplaneMode: 'Modo avión', bluetooth: 'Bluetooth', nightLight: 'Luz nocturna', batterySaver: 'Ahorro de batería', focusAssist: 'Asistente de concentración', allSettings: 'Toda la configuración', brightness: 'Brillo', manageNotifications: 'Administrar notificaciones', on: 'Activado', off: 'Desactivado'},
  zh: { fullscreen: '全屏', exitFullscreen: '退出全屏', volume: '音量', notifications: '通知', noNotifications: '没有新通知', systemActions: '系统操作', showHidden: '显示隐藏的图标', hideHidden: '隐藏图标', dateTime: '日期和时间', today: '今天', previousMonth: '上个月', nextMonth: '下个月' , actionCenter: '操作中心', wifi: 'WLAN', sound: '声音', airplaneMode: '飞行模式', bluetooth: '蓝牙', nightLight: '夜间模式', batterySaver: '电池节能模式', focusAssist: '专注助手', allSettings: '所有设置', brightness: '亮度', manageNotifications: '管理通知', on: '开', off: '关'},
  ja: { fullscreen: '全画面表示', exitFullscreen: '全画面表示を終了', volume: '音量', notifications: '通知', noNotifications: '新しい通知はありません', systemActions: 'システム操作', showHidden: '隠れているインジケーターを表示', hideHidden: 'インジケーターを隠す', dateTime: '日付と時刻', today: '今日', previousMonth: '前の月', nextMonth: '次の月' , actionCenter: 'アクション センター', wifi: 'Wi-Fi', sound: 'サウンド', airplaneMode: '機内モード', bluetooth: 'Bluetooth', nightLight: '夜間モード', batterySaver: 'バッテリー節約機能', focusAssist: '集中アシスト', allSettings: 'すべての設定', brightness: '明るさ', manageNotifications: '通知の管理', on: 'オン', off: 'オフ'},
  ko: { fullscreen: '전체 화면', exitFullscreen: '전체 화면 종료', volume: '볼륨', notifications: '알림', noNotifications: '새 알림 없음', systemActions: '시스템 작업', showHidden: '숨겨진 아이콘 표시', hideHidden: '아이콘 숨기기', dateTime: '날짜 및 시간', today: '오늘', previousMonth: '이전 달', nextMonth: '다음 달' , actionCenter: '작업 센터', wifi: 'Wi-Fi', sound: '사운드', airplaneMode: '비행기 모드', bluetooth: 'Bluetooth', nightLight: '야간 모드', batterySaver: '배터리 절약 모드', focusAssist: '방해 금지 집중 지원', allSettings: '모든 설정', brightness: '밝기', manageNotifications: '알림 관리', on: '켜짐', off: '꺼짐'},
  be: { fullscreen: 'На ўвесь экран', exitFullscreen: 'Выйсці з поўнага экрана', volume: 'Гучнасць', notifications: 'Апавяшчэнні', noNotifications: 'Новых апавяшчэнняў няма', systemActions: 'Сістэмныя дзеянні', showHidden: 'Паказаць схаваныя значкі', hideHidden: 'Схаваць значкі', dateTime: 'Дата і час', today: 'Сёння', previousMonth: 'Папярэдні месяц', nextMonth: 'Наступны месяц' , actionCenter: 'Цэнтр апавяшчэнняў', wifi: 'Wi-Fi', sound: 'Гук', airplaneMode: 'Рэжым «у самалёце»', bluetooth: 'Bluetooth', nightLight: 'Начное святло', batterySaver: 'Эканомія зараду', focusAssist: 'Фокусіроўка ўвагі', allSettings: 'Усе параметры', brightness: 'Яркасць', manageNotifications: 'Кіраванне апавяшчэннямі', on: 'Уключана', off: 'Выключана'},
  kk: { fullscreen: 'Толық экран', exitFullscreen: 'Толық экраннан шығу', volume: 'Дыбыс деңгейі', notifications: 'Хабарландырулар', noNotifications: 'Жаңа хабарландыру жоқ', systemActions: 'Жүйелік әрекеттер', showHidden: 'Жасырын белгілерді көрсету', hideHidden: 'Белгілерді жасыру', dateTime: 'Күн мен уақыт', today: 'Бүгін', previousMonth: 'Алдыңғы ай', nextMonth: 'Келесі ай' , actionCenter: 'Әрекеттер орталығы', wifi: 'Wi-Fi', sound: 'Дыбыс', airplaneMode: 'Ұшақ режимі', bluetooth: 'Bluetooth', nightLight: 'Түнгі жарық', batterySaver: 'Батарея үнемдеуіші', focusAssist: 'Назар аудару көмекшісі', allSettings: 'Барлық параметрлер', brightness: 'Жарықтық', manageNotifications: 'Хабарландыруларды басқару', on: 'Қосулы', off: 'Өшірулі'},
};

type QuickTileKey = 'wifi' | 'bluetooth' | 'airplane' | 'nightLight' | 'batterySaver' | 'focusAssist';

/**
 * Windows 10 / 11 Action Center: quick-action tiles above the notification list. The tiles keep their state in the
 * shell (they do not drive a network or audio stack); the notification list has no source yet, so it stays empty.
 */
function ModernActionCenter({
  labels,
  tiles,
  onToggle,
  volumeLevel,
  onVolumeLevelChange,
  brightness,
  onBrightnessChange,
  onOpenControlPanel,
}: {
  labels: TrayLabels;
  tiles: Record<QuickTileKey, boolean>;
  onToggle: (key: QuickTileKey) => void;
  volumeLevel: number;
  onVolumeLevelChange: (value: number) => void;
  brightness: number;
  onBrightnessChange: (value: number) => void;
  onOpenControlPanel?: () => void;
}) {
  // A subset of the real Windows 11 quick-settings grid (which has more tiles and is editable);
  // these are the ones this project can back with a real toggle or state.
  const definitions: Array<{ key: QuickTileKey; label: string; onIcon: ReactNode; offIcon: ReactNode }> = [
    { key: 'wifi', label: labels.wifi, onIcon: <Wifi size={18} />, offIcon: <WifiOff size={18} /> },
    { key: 'bluetooth', label: labels.bluetooth, onIcon: <Bluetooth size={18} />, offIcon: <BluetoothOff size={18} /> },
    { key: 'airplane', label: labels.airplaneMode, onIcon: <Plane size={18} />, offIcon: <Plane size={18} /> },
    { key: 'nightLight', label: labels.nightLight, onIcon: <MoonStar size={18} />, offIcon: <Moon size={18} /> },
    { key: 'batterySaver', label: labels.batterySaver, onIcon: <Zap size={18} />, offIcon: <ZapOff size={18} /> },
    { key: 'focusAssist', label: labels.focusAssist, onIcon: <BellOff size={18} />, offIcon: <Bell size={18} /> },
  ];
  return (
    <div className="action-center-panel" role="dialog" aria-label={labels.actionCenter} onClick={(event) => event.stopPropagation()}>
      <div className="action-center-panel__notifications">
        <div className="action-center-panel__header">
          <span>{labels.manageNotifications}</span>
        </div>
        <div className="action-center-panel__empty">{labels.noNotifications}</div>
      </div>
      <div className="action-center-panel__tiles">
        {definitions.map((tile) => {
          const on = tiles[tile.key];
          return (
            <button key={tile.key} type="button" aria-pressed={on} className={`action-center-panel__tile ${on ? 'is-on' : ''}`} onClick={() => onToggle(tile.key)}>
              <span className="action-center-panel__tile-icon" aria-hidden="true">{on ? tile.onIcon : tile.offIcon}</span>
              <span className="action-center-panel__tile-label">{tile.label}</span>
            </button>
          );
        })}
      </div>
      {onOpenControlPanel && (
        <button type="button" className="action-center-panel__all-settings" onClick={onOpenControlPanel}>
          <Settings size={16} aria-hidden="true" />
          <span>{labels.allSettings}</span>
        </button>
      )}
      <div className="action-center-panel__sliders">
        <label className="action-center-panel__slider">
          <Sun size={16} aria-hidden="true" />
          <input type="range" min={10} max={100} value={brightness} onChange={(event) => onBrightnessChange(Number(event.currentTarget.value))} aria-label={labels.brightness} />
        </label>
        <label className="action-center-panel__slider">
          {volumeLevel === 0 ? <VolumeX size={16} aria-hidden="true" /> : <Volume2 size={16} aria-hidden="true" />}
          <input type="range" min={0} max={100} value={volumeLevel} onChange={(event) => onVolumeLevelChange(Number(event.currentTarget.value))} aria-label={labels.volume} />
        </label>
      </div>
    </div>
  );
}

/** Systems whose clock shows the date under the time. */
function hasDateInTray(theme: ThemeId): boolean {
  return theme === 'win7' || theme === 'vista' || theme === 'win10' || theme === 'win11';
}

/**
 * Systems whose tray clock opens a flyout (analog clock + calendar) on a single click.
 * Real Windows 98/2000/XP do nothing on a single click (only a tooltip); double-clicking opens
 * the Date and Time control panel. The clickable flyout was introduced in Vista and kept since.
 */
function hasClockFlyout(theme: ThemeId): boolean {
  return theme !== 'win-98' && theme !== 'win2000' && theme !== 'win-xp';
}

function areSameDay(a: Date, b: Date): boolean {
  return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
}

function ClockCalendarPopup({ language, time, labels, theme, onOpenCalendar }: { language: Language; time: Date; labels: TrayLabels; theme: ThemeId; onOpenCalendar?: () => void }) {
  const { visibleMonth, selectedDate } = useCalendarCenter();
  const labourCountries = useLabourCountries();
  const monthCursor = visibleMonth;
  const weekStartsOnMonday = language === 'ru' || language === 'fr' || language === 'es';
  const weekStart = weekStartsOnMonday ? 1 : 0;

  const weekdayLabels = useMemo(() => {
    const formatter = new Intl.DateTimeFormat(language, { weekday: 'short' });
    return Array.from({ length: 7 }, (_, index) => formatter.format(new Date(2024, 0, 7 + ((weekStart + index) % 7))).replace('.', ''));
  }, [language, weekStart]);

  const calendarCells = useMemo(() => {
    const year = monthCursor.getFullYear();
    const month = monthCursor.getMonth();
    const firstWeekday = new Date(year, month, 1).getDay();
    const leadingEmpty = (firstWeekday - weekStart + 7) % 7;
    const dayCount = new Date(year, month + 1, 0).getDate();
    return [
      ...Array.from({ length: leadingEmpty }, () => null),
      ...Array.from({ length: dayCount }, (_, index) => new Date(year, month, index + 1)),
    ];
  }, [monthCursor, weekStart]);

  const monthLabel = new Intl.DateTimeFormat(language, { month: 'long', year: 'numeric' }).format(monthCursor);
  const hourRotation = ((time.getHours() % 12) + time.getMinutes() / 60) * 30;
  const minuteRotation = (time.getMinutes() + time.getSeconds() / 60) * 6;
  const secondRotation = time.getSeconds() * 6;

  return (
    <div className={`xp-clock-popup xp-clock-popup--${theme}`} role="dialog" aria-label={labels.dateTime} onClick={(event) => event.stopPropagation()}>
      <div className={`xp-clock-popup__header ${['win10','win11'].includes(theme) ? 'is-modern-windows' : ''}`}>
        <div>
          <div className="xp-clock-popup__title">{labels.dateTime}</div>
          <div className="xp-clock-popup__date">{new Intl.DateTimeFormat(language, { dateStyle: 'full' }).format(time)}</div>
        </div>
        {!['win10','win11','ubuntu','arch','webos'].includes(theme) && <div className="xp-analog-clock" aria-hidden="true">
          <span className="xp-analog-clock__center" />
          <span className="xp-analog-clock__hand xp-analog-clock__hand--hour" style={{ transform: `translateX(-50%) rotate(${hourRotation}deg)` }} />
          <span className="xp-analog-clock__hand xp-analog-clock__hand--minute" style={{ transform: `translateX(-50%) rotate(${minuteRotation}deg)` }} />
          <span className="xp-analog-clock__hand xp-analog-clock__hand--second" style={{ transform: `translateX(-50%) rotate(${secondRotation}deg)` }} />
        </div>}
      </div>
      <div className={`xp-clock-popup__digital ${['win10','win11','ubuntu','arch','webos'].includes(theme) ? 'is-primary-time' : ''}`}>{time.toLocaleTimeString(language, { hour: '2-digit', minute: '2-digit', second: '2-digit' })}</div>
      <div className="xp-clock-popup__calendar">
        <div className="xp-clock-popup__month-row">
          <button type="button" onClick={() => moveCalendarMonth(-1)} aria-label={labels.previousMonth} title={labels.previousMonth}>‹</button>
          <span>{monthLabel}</span>
          <button type="button" onClick={() => moveCalendarMonth(1)} aria-label={labels.nextMonth} title={labels.nextMonth}>›</button>
        </div>
        <div className="xp-clock-popup__weekdays">{weekdayLabels.map((weekday, index) => <span key={`${weekday}-${index}`}>{weekday}</span>)}</div>
        <div className="xp-clock-popup__days">
          {calendarCells.map((date, index) => date ? (() => {
            const holidays = getHolidaysForDate(date);
            const dayOff = isSelectedCountryWeekend(date, labourCountries);
            const makeupWork = isMakeupWorkday(date, labourCountries);
            const holidayNames = holidays.map((holiday) => `${NATIONAL_COUNTRIES.find((country) => country.code === holiday.country)?.flag ?? ''} ${getHolidayTitle(holiday, language)}`);
            const tooltip = [dayOff ? (language === 'ru' ? 'Выходной' : 'Day off') : '', makeupWork ? (language === 'ru' ? 'Рабочий день' : 'Working day') : '', ...holidayNames, ...getCalendarEventsForDate(date).map((event) => event.summary)].filter(Boolean).join(', ');
            return <button type="button" key={date.toISOString()} className={`${areSameDay(date, time) ? 'is-today' : ''} ${areSameDay(date, selectedDate) ? 'is-selected' : ''} ${dayOff ? 'is-labour-weekend' : ''} ${makeupWork ? 'is-makeup-workday' : ''} ${holidays.length ? 'has-national-holiday' : ''}`} title={tooltip || (areSameDay(date, time) ? labels.today : date.toLocaleDateString(language))} aria-pressed={areSameDay(date, selectedDate)} onClick={() => { selectCalendarDate(date); onOpenCalendar?.(); }}>{date.getDate()}{(holidays.length > 0 || dayOff || makeupWork) && <i aria-hidden="true" className="xp-clock-popup__holiday-dot" />}</button>;
          })() : <span key={`empty-${index}`} aria-hidden="true" />)}
        </div>
        <button type="button" className="xp-clock-popup__open-calendar" onClick={onOpenCalendar}>{language === 'ru' ? 'Открыть календарь' : 'Open Calendar'}</button>
      </div>
    </div>
  );
}

export function TaskbarSystemArea({
  language,
  isXpFamily,
  trayRef,
  volumeLevel,
  showVolumePanel,
  showNotificationPanel,
  showSystemActionMenu,
  onVolumeToggle,
  onNotificationToggle,
  onSystemActionToggle,
  onVolumeLevelChange,
  isFullscreen,
  onFullscreenToggle,
  time,
  volumeIconSrc,
  muteIconSrc,
  fullscreenIconSrc,
  notificationIconSrc,
  trayExpandIconSrc,
  onOpenCalendar,
  languageSlot,
  brightness,
  onBrightnessChange,
  onOpenControlPanel,
}: TaskbarSystemAreaProps) {
  const { theme } = useApp();
  const isWin7 = theme === 'win7';
  const isVista = theme === 'vista';
  const isWin2000 = theme === 'win2000';
  const isWin10 = theme === 'win10';
  const isWin11 = theme === 'win11';
  // Windows 2000 introduced "hide inactive icons"; Vista, 7, 10 and 11 all kept the same chevron
  // (as a glass/Mica pop-up from Vista on). Windows 98 never had it, so it stays excluded.
  const useExpandableTray = isXpFamily || isWin7 || isVista || isWin2000 || isWin10 || isWin11;
  const [hiddenTrayExpanded, setHiddenTrayExpanded] = useState(false);
  const [showClockPanel, setShowClockPanel] = useState(false);
  const [quickTiles, setQuickTiles] = useState<Record<QuickTileKey, boolean>>({ wifi: true, bluetooth: false, airplane: false, nightLight: false, batterySaver: false, focusAssist: false });
  const [localBrightness, setLocalBrightness] = useState(100);
  const brightnessValue = brightness ?? localBrightness;
  const handleBrightnessChange = onBrightnessChange ?? setLocalBrightness;
  const isModernTray = theme === 'win10' || theme === 'win11';
  const labels = TRAY_LABELS[language] ?? TRAY_LABELS.ru ?? TRAY_LABELS.en;

  useEffect(() => { void ensureCalendarEvents(language); }, [language]);

  useEffect(() => {
    const handleClickAway = (event: MouseEvent) => {
      if (trayRef.current && !trayRef.current.contains(event.target as Node)) setShowClockPanel(false);
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setShowClockPanel(false);
        setHiddenTrayExpanded(false);
      }
    };
    document.addEventListener('mousedown', handleClickAway);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickAway);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [trayRef]);

  useEffect(() => {
    if (!useExpandableTray) setHiddenTrayExpanded(false);
  }, [useExpandableTray]);

  const closeOtherPanels = () => {
    if (showVolumePanel) onVolumeToggle();
    if (showNotificationPanel) onNotificationToggle();
    if (showSystemActionMenu) onSystemActionToggle();
  };

  const handleClockToggle = () => {
    setShowClockPanel((current) => {
      if (!current) closeOtherPanels();
      return !current;
    });
    setHiddenTrayExpanded(false);
  };

  const handleTrayExpandToggle = () => {
    setHiddenTrayExpanded((current) => {
      if (current) {
        if (showNotificationPanel) onNotificationToggle();
        if (showSystemActionMenu) onSystemActionToggle();
      }
      return !current;
    });
    setShowClockPanel(false);
  };

  const hiddenTabIndex = useExpandableTray && !hiddenTrayExpanded ? -1 : 0;

  const fullscreenControl = fullscreenIconSrc ? (
    <button type="button" tabIndex={hiddenTabIndex} onClick={() => { setShowClockPanel(false); onFullscreenToggle(); }} className="taskbar-tray-icon" title={isFullscreen ? labels.exitFullscreen : labels.fullscreen} aria-label={isFullscreen ? labels.exitFullscreen : labels.fullscreen}>
      <img src={fullscreenIconSrc} alt="" className="w-4 h-4" />
    </button>
  ) : null;

  const notificationControl = (
    <div className="relative">
      <button type="button" tabIndex={hiddenTabIndex} onClick={() => { setShowClockPanel(false); onNotificationToggle(); }} className="taskbar-tray-icon" title={labels.notifications} aria-label={labels.notifications}>
        {notificationIconSrc && <img src={notificationIconSrc} alt="" className="w-4 h-4" />}
      </button>
      {showNotificationPanel && isModernTray && (
        <ModernActionCenter
          labels={labels}
          tiles={quickTiles}
          onToggle={(key) => setQuickTiles((current) => ({ ...current, [key]: !current[key] }))}
          volumeLevel={volumeLevel}
          onVolumeLevelChange={onVolumeLevelChange}
          brightness={brightnessValue}
          onBrightnessChange={handleBrightnessChange}
          onOpenControlPanel={onOpenControlPanel}
        />
      )}
      {showNotificationPanel && !isModernTray && <div className="absolute right-0 bottom-full mb-2 w-48 rounded-lg border border-[#90aee6] bg-[#fefefe] px-4 py-3 shadow-[0_6px_16px_rgba(0,0,0,0.35)] text-[11px] text-[#1b1b1b] z-50">{labels.noNotifications}</div>}
    </div>
  );

  const systemActionControl = (
    <div className="relative">
      <button type="button" tabIndex={hiddenTabIndex} onClick={() => { setShowClockPanel(false); onSystemActionToggle(); }} className="taskbar-tray-icon system-action-trigger" title={labels.systemActions} aria-label={labels.systemActions}>
        <span className="text-xs" aria-hidden="true">⚡</span>
      </button>
      <SystemActionMenu isOpen={showSystemActionMenu} onClose={onSystemActionToggle} />
    </div>
  );

  return (
    <div className="taskbar-system-area relative flex h-full items-center gap-1.5">
      {languageSlot}
      {useExpandableTray && trayExpandIconSrc && (
        <button type="button" onClick={handleTrayExpandToggle} className={`taskbar-tray-icon taskbar-tray-icon--compact taskbar-tray-expand ${isWin7 ? 'win7-tray-expand' : ''} ${isVista ? 'vista-tray-expand' : ''} ${isWin2000 ? 'win2000-tray-expand' : ''} ${isWin10 ? 'win10-tray-expand' : ''} ${isWin11 ? 'win11-tray-expand' : ''} ${hiddenTrayExpanded ? 'is-open' : ''}`} title={hiddenTrayExpanded ? labels.hideHidden : labels.showHidden} aria-label={hiddenTrayExpanded ? labels.hideHidden : labels.showHidden} aria-expanded={hiddenTrayExpanded}>
          <img src={trayExpandIconSrc} alt="" className="w-3 h-3" />
        </button>
      )}

      {useExpandableTray ? (
        <div className={`${isWin7 ? 'win7-tray-hidden-icons' : isVista ? 'vista-tray-hidden-icons' : isWin2000 ? 'win2000-tray-hidden-icons' : isWin10 ? 'win10-tray-hidden-icons' : isWin11 ? 'win11-tray-hidden-icons' : 'xp-tray-hidden-icons'} ${hiddenTrayExpanded ? 'is-open' : ''}`} aria-hidden={!hiddenTrayExpanded}>
          {fullscreenControl}
          {notificationControl}
          {systemActionControl}
        </div>
      ) : <>{fullscreenControl}{notificationControl}{systemActionControl}</>}

      <div className="relative">
        <button type="button" onClick={() => { setShowClockPanel(false); setHiddenTrayExpanded(false); onVolumeToggle(); }} className="taskbar-tray-icon" title={labels.volume} aria-label={labels.volume}>
          <img src={volumeLevel === 0 ? muteIconSrc : volumeIconSrc} alt="" className="w-4 h-4" />
        </button>
        {showVolumePanel && (
          <div className="absolute right-0 bottom-full mb-2 w-32 rounded-lg border border-[#90aee6] bg-[#fefefe] px-3 py-3 shadow-[0_6px_16px_rgba(0,0,0,0.35)] flex items-center gap-3 z-50">
            <img src={volumeLevel === 0 ? muteIconSrc : volumeIconSrc} alt="" className="volume-panel__icon w-4 h-4" />
            <div className="volume-slider-wrapper"><input type="range" min={0} max={100} value={volumeLevel} onChange={(event) => onVolumeLevelChange(Number(event.currentTarget.value))} className="volume-slider" aria-label={labels.volume} /></div>
          </div>
        )}
      </div>

      <div className="relative h-full">
        <button
          type="button"
          onClick={hasClockFlyout(theme) ? handleClockToggle : undefined}
          onDoubleClick={!hasClockFlyout(theme) ? () => onOpenCalendar?.() : undefined}
          className={`taskbar-tray-time ${showClockPanel && hasClockFlyout(theme) ? 'is-open' : ''}`}
          aria-label={labels.dateTime}
          aria-expanded={hasClockFlyout(theme) ? showClockPanel : undefined}
          /* Windows 98/2000/XP show only a plain date tooltip, like the real tray clock; the others
             label the clickable flyout instead. */
          title={hasClockFlyout(theme) ? labels.dateTime : new Intl.DateTimeFormat(language, { dateStyle: 'full' }).format(time)}
        >
          {/* Windows Vista, 7, 10 and 11 show the time over the date; Windows 95/98/2000/XP show the time alone. */}
          {hasDateInTray(theme) ? (
            <span className="win7-tray-clock flex flex-col items-center leading-tight text-[11px] font-semibold" style={{ textShadow: '0 1px 0 rgba(0,0,0,0.4)' }}>
              <span>{time.toLocaleTimeString(language, { hour: 'numeric', minute: '2-digit' }).replace(/[\u202f\u00a0]/g, ' ')}</span>
              <span>{time.toLocaleDateString(language, { month: 'numeric', day: 'numeric', year: 'numeric' })}</span>
            </span>
          ) : (
            <span className="text-[11px] font-semibold tracking-wide" style={{ textShadow: '0 1px 0 rgba(0,0,0,0.4)' }}>{time.toLocaleTimeString(language, { hour: 'numeric', minute: '2-digit' }).replace(/[\u202f\u00a0]/g, ' ')}</span>
          )}
        </button>
        {hasClockFlyout(theme) && showClockPanel && <ClockCalendarPopup language={language} time={time} labels={labels} theme={theme} onOpenCalendar={onOpenCalendar} />}
      </div>
    </div>
  );
}
