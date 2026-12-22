import type { Language } from './translations';

/**
 * UI strings for "My Network Places" (Windows 2000 desktop, reused as "Network Neighborhood" on
 * 95/98) and "Connect to the Internet" (Windows 2000 desktop). Every key has all nine interface
 * languages; the lookup falls back to English.
 */
const NETWORK_PLACES_STRINGS = {
  myNetworkPlacesTitle: {
    en: 'My Network Places', ru: 'Сетевое окружение', fr: 'Favoris réseau', es: 'Mis sitios de red', zh: '网上邻居',
    ja: 'マイ ネットワーク', ko: '네트워크 환경', be: 'Сеткавае асяроддзе', kk: 'Желілік орта',
  },
  networkNeighborhoodTitle: {
    en: 'Network Neighborhood', ru: 'Сетевое окружение', fr: 'Voisinage réseau', es: 'Entorno de red', zh: '网上邻居',
    ja: 'ネットワークコンピュータ', ko: '네트워크 환경', be: 'Сеткавае асяроддзе', kk: 'Желілік орта',
  },
  networkPlacesIntro: {
    en: "A browser can't speak FTP directly, so these official public archives are listed here as regular HTTPS links. Each one opens in a new tab.",
    ru: 'Браузер не умеет напрямую работать по FTP, поэтому эти официальные публичные архивы представлены здесь обычными HTTPS-ссылками. Каждая открывается в новой вкладке.',
    fr: "Un navigateur ne sait pas parler FTP directement, ces archives publiques officielles sont donc proposées ici sous forme de liens HTTPS classiques. Chacune s'ouvre dans un nouvel onglet.",
    es: 'Un navegador no puede hablar FTP directamente, así que estos archivos públicos oficiales se muestran aquí como enlaces HTTPS normales. Cada uno se abre en una pestaña nueva.',
    zh: '浏览器无法直接使用 FTP 协议,因此这些官方公共镜像以普通 HTTPS 链接的形式列在此处,每个链接都会在新标签页中打开。',
    ja: 'ブラウザーは FTP を直接扱えないため、これらの公式パブリック アーカイブは通常の HTTPS リンクとして表示されます。それぞれ新しいタブで開きます。',
    ko: '브라우저는 FTP를 직접 처리할 수 없으므로 이 공식 공개 아카이브는 일반 HTTPS 링크로 표시됩니다. 각 항목은 새 탭에서 열립니다.',
    be: 'Браўзер не ўмее наўпрост працаваць па FTP, таму гэтыя афіцыйныя публічныя архівы прадстаўлены тут звычайнымі HTTPS-спасылкамі. Кожная адкрываецца ў новай картцы.',
    kk: 'Браузер FTP хаттамасын тікелей қолдамайды, сондықтан бұл ресми ашық архивтер әдеттегі HTTPS сілтемелері түрінде берілген. Әрқайсысы жаңа қойындыда ашылады.',
  },
  openLink: {
    en: 'Open', ru: 'Открыть', fr: 'Ouvrir', es: 'Abrir', zh: '打开',
    ja: '開く', ko: '열기', be: 'Адкрыць', kk: 'Ашу',
  },
  gnuFtpDesc: {
    en: 'GNU Project FTP archive: source releases of GNU software.',
    ru: 'FTP-архив проекта GNU: исходные релизы программ GNU.',
    fr: 'Archive FTP du projet GNU : versions source des logiciels GNU.',
    es: 'Archivo FTP del Proyecto GNU: versiones de código fuente del software GNU.',
    zh: 'GNU 计划 FTP 镜像:GNU 软件的源代码发行版。',
    ja: 'GNU プロジェクトの FTP アーカイブ。GNU ソフトウェアのソース リリース。',
    ko: 'GNU 프로젝트 FTP 아카이브입니다. GNU 소프트웨어의 소스 릴리스를 제공합니다.',
    be: 'FTP-архіў праекта GNU: зыходныя рэлізы праграм GNU.',
    kk: 'GNU жобасының FTP архиві: GNU бағдарламалық құралының бастапқы кодты шығарылымдары.',
  },
  debianFtpDesc: {
    en: 'Debian archive: packages and ISO images for the Debian GNU/Linux distribution.',
    ru: 'Архив Debian: пакеты и ISO-образы дистрибутива Debian GNU/Linux.',
    fr: 'Archive Debian : paquets et images ISO de la distribution Debian GNU/Linux.',
    es: 'Archivo de Debian: paquetes e imágenes ISO de la distribución Debian GNU/Linux.',
    zh: 'Debian 镜像:Debian GNU/Linux 发行版的软件包和 ISO 镜像。',
    ja: 'Debian アーカイブ。Debian GNU/Linux ディストリビューションのパッケージと ISO イメージ。',
    ko: 'Debian 아카이브입니다. Debian GNU/Linux 배포판의 패키지와 ISO 이미지를 제공합니다.',
    be: 'Архіў Debian: пакеты і ISO-вобразы дыстрыбутыва Debian GNU/Linux.',
    kk: 'Debian архиві: Debian GNU/Linux дистрибутивінің пакеттері мен ISO бейнелері.',
  },
  kernelFtpDesc: {
    en: 'kernel.org archive: official Linux kernel source releases.',
    ru: 'Архив kernel.org: официальные исходные релизы ядра Linux.',
    fr: 'Archive kernel.org : versions source officielles du noyau Linux.',
    es: 'Archivo de kernel.org: versiones de código fuente oficiales del núcleo Linux.',
    zh: 'kernel.org 镜像:官方 Linux 内核源代码发行版。',
    ja: 'kernel.org アーカイブ。Linux カーネルの公式ソース リリース。',
    ko: 'kernel.org 아카이브입니다. 공식 Linux 커널 소스 릴리스를 제공합니다.',
    be: 'Архіў kernel.org: афіцыйныя зыходныя рэлізы ядра Linux.',
    kk: 'kernel.org архиві: Linux ядросының ресми бастапқы кодты шығарылымдары.',
  },
  mozillaFtpDesc: {
    en: 'Mozilla archive: historical and release builds of Firefox and other Mozilla software.',
    ru: 'Архив Mozilla: исторические и релизные сборки Firefox и другого ПО Mozilla.',
    fr: "Archive Mozilla : versions historiques et versions publiées de Firefox et d'autres logiciels Mozilla.",
    es: 'Archivo de Mozilla: compilaciones históricas y de lanzamiento de Firefox y otro software de Mozilla.',
    zh: 'Mozilla 镜像:Firefox 及其他 Mozilla 软件的历史版本与发行版本。',
    ja: 'Mozilla アーカイブ。Firefox など Mozilla 製ソフトウェアの過去のビルドとリリース ビルド。',
    ko: 'Mozilla 아카이브입니다. Firefox 및 기타 Mozilla 소프트웨어의 이전 빌드와 릴리스 빌드를 제공합니다.',
    be: 'Архіў Mozilla: гістарычныя і рэлізныя зборкі Firefox і іншага ПЗ Mozilla.',
    kk: 'Mozilla архиві: Firefox және басқа Mozilla бағдарламалық құралының тарихи және шығарылым құрастырылымдары.',
  },
  connectToInternetTitle: {
    en: 'Connect to the Internet', ru: 'Подключение к Интернету', fr: 'Connexion à Internet', es: 'Conectarse a Internet', zh: '连接到 Internet',
    ja: 'インターネットへの接続', ko: '인터넷에 연결', be: 'Падключэнне да Інтэрнэту', kk: 'Интернетке қосылу',
  },
  statusConnected: {
    en: 'Connected', ru: 'Подключено', fr: 'Connecté', es: 'Conectado', zh: '已连接',
    ja: '接続済み', ko: '연결됨', be: 'Падключана', kk: 'Қосылған',
  },
  checkingConnection: {
    en: 'Looking up your connection…', ru: 'Определение параметров подключения…', fr: 'Recherche de votre connexion…', es: 'Buscando los datos de tu conexión…', zh: '正在查询连接信息…',
    ja: '接続情報を取得しています…', ko: '연결 정보를 조회하는 중…', be: 'Вызначэнне параметраў падключэння…', kk: 'Қосылым параметрлерін анықтау…',
  },
  ipAddressLabel: {
    en: 'IP address', ru: 'IP-адрес', fr: 'Adresse IP', es: 'Dirección IP', zh: 'IP 地址',
    ja: 'IP アドレス', ko: 'IP 주소', be: 'IP-адрас', kk: 'IP мекенжайы',
  },
  locationLabel: {
    en: 'Location', ru: 'Местоположение', fr: 'Emplacement', es: 'Ubicación', zh: '位置',
    ja: '場所', ko: '위치', be: 'Месцазнаходжанне', kk: 'Орналасуы',
  },
  providerLabel: {
    en: 'Provider', ru: 'Провайдер', fr: 'Fournisseur', es: 'Proveedor', zh: '提供商',
    ja: 'プロバイダー', ko: '제공업체', be: 'Правайдар', kk: 'Провайдер',
  },
  sourceNote: {
    en: 'Address and location looked up from', ru: 'Адрес и местоположение определены через', fr: "Adresse et emplacement obtenus auprès de", es: 'Dirección y ubicación obtenidas de', zh: '地址和位置信息来自',
    ja: 'アドレスと場所の取得元:', ko: '주소 및 위치 조회 출처:', be: 'Адрас і месцазнаходжанне вызначаны праз', kk: 'Мекенжай мен орналасу мына арқылы анықталды:',
  },
  errorNote: {
    en: "Connection details couldn't be looked up right now.", ru: 'Не удалось получить данные о подключении.', fr: "Les détails de connexion n'ont pas pu être récupérés pour le moment.", es: 'No se pudieron obtener los datos de la conexión en este momento.', zh: '暂时无法查询连接详情。',
    ja: '現在、接続の詳細を取得できませんでした。', ko: '지금은 연결 세부 정보를 조회할 수 없습니다.', be: 'Не атрымалася атрымаць звесткі аб падключэнні.', kk: 'Қазіргі уақытта қосылым мәліметтерін алу мүмкін болмады.',
  },
  retry: {
    en: 'Retry', ru: 'Повторить', fr: 'Réessayer', es: 'Reintentar', zh: '重试',
    ja: '再試行', ko: '다시 시도', be: 'Паўтарыць', kk: 'Қайталау',
  },
  alwaysOnNote: {
    en: 'This computer is always online in this project; there is no dial-up or disconnect switch.',
    ru: 'В этом проекте компьютер всегда в сети; переключателя дозвона или отключения нет.',
    fr: "Dans ce projet, l'ordinateur est toujours en ligne ; il n'y a pas de commutateur d'appel ou de déconnexion.",
    es: 'En este proyecto, el equipo siempre está en línea; no hay interruptor de marcado o desconexión.',
    zh: '在本项目中此电脑始终保持在线,没有拨号或断开连接的开关。',
    ja: 'このプロジェクトでは、このコンピューターは常にオンラインです。ダイヤルアップや切断の切り替えはありません。',
    ko: '이 프로젝트에서는 이 컴퓨터가 항상 온라인 상태이며, 다이얼업이나 연결 해제 스위치는 없습니다.',
    be: 'У гэтым праекце камп’ютар заўсёды ў сетцы; пераключальніка дазвону ці адключэння няма.',
    kk: 'Бұл жобада компьютер әрқашан желіде; теру немесе ажырату қосқышы жоқ.',
  },
} as const;

export type NetworkPlacesStringKey = keyof typeof NETWORK_PLACES_STRINGS;

/** Returns the string for the language, falling back to English. */
export function networkPlacesText(language: Language | string, key: NetworkPlacesStringKey): string {
  const entry: Record<string, string> = NETWORK_PLACES_STRINGS[key];
  const code = language.split('-')[0];
  return entry[code] ?? entry.en;
}
