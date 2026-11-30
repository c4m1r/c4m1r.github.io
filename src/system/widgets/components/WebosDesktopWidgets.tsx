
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
import type { DesktopWidgetsVisibility, WidgetAppearance } from '../types';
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

export function WebosDesktopWidgets({ themeKey, visibility, appearance, onOpenFeed, onOpenGalleryImage, onOpenCalendar }: WebosDesktopWidgetsProps) {
  const items: DesktopWidgetItem[] = [
    ...(visibility.weather ? [{ id: 'weather', title: 'Погода', content: <WeatherWidget />, presets: presets(), defaultPreset: 'standard' }] : []),
    ...(visibility.clock ? [{ id: 'clockCalendar', title: 'Часы и календарь', content: <ClockCalendarWidget onOpenCalendar={onOpenCalendar} design={appearance.design} />, presets: presets(), defaultPreset: 'standard' }] : []),
    ...(visibility.winamp ? [{ id: 'winamp', title: 'Winamp', content: <WinampWidget />, presets: presets(), defaultPreset: 'standard' }] : []),
    ...(visibility.quotes ? [{ id: 'quotes', title: 'Цитаты', content: <QuotesWidget />, presets: presets(), defaultPreset: 'standard' }] : []),
    ...(visibility.currency ? [{ id: 'currency', title: 'Курсы валют', content: <CurrencyWidget />, presets: presets(), defaultPreset: 'standard' }] : []),
    ...(visibility.monitor ? [{ id: 'monitor', title: 'Монитор системы', content: <SystemMonitorWidget design={appearance.design} />, presets: presets(), defaultPreset: 'standard' }] : []),
    ...(visibility.news ? [{ id: 'news', title: 'Новости RSS', content: <NewsWidget onOpenFeed={onOpenFeed} />, presets: presets(), defaultPreset: 'standard' }] : []),
    ...(visibility.gallery ? [{ id: 'gallery', title: 'Галерея', content: <GalleryWidget onOpenOriginal={onOpenGalleryImage} />, presets: presets(), defaultPreset: 'standard' }] : []),
  ];

  return <DesktopWidgetCanvas key={themeKey} themeKey={themeKey} items={items} appearance={appearance} />;
}
