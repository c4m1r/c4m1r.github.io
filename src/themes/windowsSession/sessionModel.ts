/** Session family is selected by the boot profile, not by the inherited desktop skin. */
export type WindowsSessionKind = 'classic' | 'xp' | 'server2003' | 'vista' | 'win7' | 'win8' | 'win10' | 'win11' | 'other';
export function windowsSessionKind(theme: string, profile?: string | null): WindowsSessionKind {
  if (profile === 'server2003' && theme === 'win-xp') return 'server2003';
  if (theme === 'win-98' || theme === 'win2000') return 'classic';
  if (theme === 'win-xp') return 'xp';
  if (theme === 'vista' || theme === 'win7' || theme === 'win8' || theme === 'win10' || theme === 'win11') return theme;
  return 'other';
}
export function usesNativeAccountScreen(kind: WindowsSessionKind): boolean {
  return ['server2003','vista','win8','win10','win11'].includes(kind);
}
export function usesModernBoot(kind: WindowsSessionKind): boolean {
  return ['server2003','win8','win10','win11'].includes(kind);
}
export function isServerSession(profile?: string | null): boolean {
  return ['server2003','server2008','server2012','server2016','server2019'].includes(profile ?? '');
}
export function desktopLogonPolicy(theme: string): 'webos-chime' | 'silent' | 'recorded' {
  if (theme === 'webos') return 'webos-chime';
  // 8 and 10 shipped with startup sound disabled. 11 needs a verified native boot recording; never inherit the 7 desktop sound.
  if (['win8','win10','win11'].includes(theme)) return 'silent';
  return 'recorded';
}
