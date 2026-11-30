
import { WeatherWidget } from './WeatherWidget';
import { ClockCalendarWidget } from './ClockCalendarWidget';
import { WinampWidget } from './WinampWidget';
import { QuotesWidget } from './QuotesWidget';
import { CurrencyWidget } from './CurrencyWidget';
import { SystemMonitorWidget } from './SystemMonitorWidget';
import { NewsWidget } from './NewsWidget';
import { GalleryWidget } from './GalleryWidget';
import { DesktopWidgetCanvas, type DesktopWidgetItem } from './DesktopWidgetCanvas';
import { createDesktopWidgetPresets } from '../types';
import { getWidgetDesign, type DesktopWidgetsVisibility, type WidgetAppearance } from '../types';
import '../widgets.css';

interface WebosDesktopWidgetsProps {
  themeKey: 'webos' | 'vista';
  visibility: DesktopWidgetsVisibility;
  appearance: WidgetAppearance;
  onOpenFeed?: () => void;
  onOpenGalleryImage?: (path: string) => void;
  onOpenCalendar?: () => void;
}

const presets = createDesktopWidgetPresets;

export function SharedDesktopWidgets({ themeKey, visibility, appearance, onOpenFeed, onOpenGalleryImage, onOpenCalendar }: WebosDesktopWidgetsProps) {
  const design = (key: keyof DesktopWidgetsVisibility) => getWidgetDesign(appearance, key);
  const items: DesktopWidgetItem[] = [
    ...(visibility.weather ? [{ id: 'weather', design: design('weather'), title: 'Погода', content: <WeatherWidget />, presets: presets(), defaultPreset: 'standard' }] : []),
    ...(visibility.clock ? [{ id: 'clockCalendar', design: design('clock'), title: 'Часы и календарь', content: <ClockCalendarWidget onOpenCalendar={onOpenCalendar} design={design('clock')} />, presets: presets(), defaultPreset: 'standard' }] : []),
    ...(visibility.winamp ? [{ id: 'winamp', design: design('winamp'), title: 'Winamp', content: <WinampWidget />, presets: presets(), defaultPreset: 'standard' }] : []),
    ...(visibility.quotes ? [{ id: 'quotes', design: design('quotes'), title: 'Цитаты', content: <QuotesWidget />, presets: presets(), defaultPreset: 'standard' }] : []),
    ...(visibility.currency ? [{ id: 'currency', design: design('currency'), title: 'Курсы валют', content: <CurrencyWidget />, presets: presets(), defaultPreset: 'standard' }] : []),
    ...(visibility.monitor ? [{ id: 'monitor', design: design('monitor'), title: 'Монитор системы', content: <SystemMonitorWidget design={design('monitor')} />, presets: presets(), defaultPreset: 'standard' }] : []),
    ...(visibility.news ? [{ id: 'news', design: design('news'), title: 'Новости RSS', content: <NewsWidget onOpenFeed={onOpenFeed} />, presets: presets(), defaultPreset: 'standard' }] : []),
    ...(visibility.gallery ? [{ id: 'gallery', design: design('gallery'), title: 'Галерея', content: <GalleryWidget onOpenOriginal={onOpenGalleryImage} />, presets: presets(), defaultPreset: 'standard' }] : []),
  ];

  return <DesktopWidgetCanvas key={themeKey} themeKey={themeKey} items={items} appearance={appearance} />;
}
