import win98Clouds from '../../content/pictures/wallpapers/windows/win98-clouds.jpg';
import win7Home from '../../content/pictures/wallpapers/windows/win7-home.jpg';
import winxpBliss from '../../content/pictures/wallpapers/windows/winxp-bliss.jpg';
import win7Ultimate from '../../themes/win7/assets/images/desktop-wallpaper.jpg';
import type { Language } from '../../i18n/translations';
import { getActiveBootProfileId } from '../../themes/bootProfile';

export interface OsEditionTranslation {
  label: string;
  description: string;
}

export interface OsEdition {
  id: string;
  label: string;
  labelRu: string;
  descriptionRu: string;
  /** Full nine-language names and descriptions, where a skin has them. Other languages fall back as described in editionLabel. */
  translations?: Partial<Record<Language, OsEditionTranslation>>;
  wallpaper?: string;
  backgroundColor?: string;
  buildNumber?: string;
}

export type EditionProfileId = 'win-98' | 'win2000' | 'win-xp' | 'vista' | 'win7' | 'win8' | 'ubuntu';

export const EDITION_STORAGE_KEY = 'webos-grub-editions-v1';

// Windows Vista editions in all nine interface languages (en, ru, fr, es, zh, ja, ko, be, kk).
const VISTA_EDITION_TRANSLATIONS: Record<string, Partial<Record<Language, OsEditionTranslation>>> = {
  starter: {
    en: { label: 'Starter', description: 'A stripped-down Windows Vista edition for developing markets: no Aero, at most three programs at once and 1 GB of memory. Uses the Windows Vista Basic look.' },
    ru: { label: 'Начальная', description: 'Урезанная редакция Windows Vista для развивающихся рынков: без Aero, не более трёх одновременно запущенных программ и 1 ГБ памяти. Оформление Windows Vista Basic.' },
    fr: { label: 'Starter', description: 'Édition allégée de Windows Vista pour les marchés émergents : sans Aero, trois programmes au maximum et 1 Go de mémoire. Utilise l’apparence Windows Vista Basic.' },
    es: { label: 'Starter', description: 'Edición reducida de Windows Vista para mercados emergentes: sin Aero, como máximo tres programas a la vez y 1 GB de memoria. Usa el aspecto de Windows Vista Basic.' },
    zh: { label: '入门版', description: '面向新兴市场的精简版 Windows Vista：无 Aero，最多同时运行三个程序，内存 1 GB。使用 Windows Vista Basic 外观。' },
    ja: { label: 'スターター', description: '新興市場向けに機能を絞った Windows Vista。Aero なし、同時に起動できるプログラムは 3 つまで、メモリは 1 GB。Windows Vista Basic の外観で動作します。' },
    ko: { label: '스타터', description: '신흥 시장용으로 기능을 줄인 Windows Vista 에디션입니다. Aero 없음, 동시 실행 프로그램 최대 3개, 메모리 1GB. Windows Vista Basic 모양을 사용합니다.' },
    be: { label: 'Пачатковая', description: 'Скарочаная рэдакцыя Windows Vista для краін, што развіваюцца: без Aero, не больш за тры адначасова запушчаныя праграмы і 1 ГБ памяці. Афармленне Windows Vista Basic.' },
    kk: { label: 'Бастапқы', description: 'Дамушы нарықтарға арналған қысқартылған Windows Vista редакциясы: Aero жоқ, бір уақытта үштен көп бағдарлама жоқ және 1 ГБ жад. Windows Vista Basic безендіруі.' },
  },
  'home-basic': {
    en: { label: 'Home Basic', description: 'A basic home edition without Aero Glass and Media Center. Windows are drawn in the simplified Windows Vista Basic style.' },
    ru: { label: 'Домашняя базовая', description: 'Базовая домашняя редакция без Aero Glass и Media Center. Окна рисуются в упрощённом стиле Windows Vista Basic.' },
    fr: { label: 'Familiale de base', description: 'Édition familiale de base sans Aero Glass ni Media Center. Les fenêtres sont dessinées dans le style simplifié Windows Vista Basic.' },
    es: { label: 'Home Basic', description: 'Edición básica para el hogar sin Aero Glass ni Media Center. Las ventanas se dibujan con el estilo simplificado de Windows Vista Basic.' },
    zh: { label: '家庭基础版', description: '不含 Aero Glass 和媒体中心的基础家庭版。窗口以简化的 Windows Vista Basic 样式绘制。' },
    ja: { label: 'ホーム ベーシック', description: 'Aero Glass と Media Center を含まない基本の家庭向けエディションです。ウィンドウは簡略化された Windows Vista Basic のスタイルで描画されます。' },
    ko: { label: '홈 베이직', description: 'Aero Glass와 Media Center가 없는 기본 가정용 에디션입니다. 창은 단순화된 Windows Vista Basic 스타일로 그려집니다.' },
    be: { label: 'Хатняя базавая', description: 'Базавая хатняя рэдакцыя без Aero Glass і Media Center. Вокны малююцца ў спрошчаным стылі Windows Vista Basic.' },
    kk: { label: 'Үйлік базалық', description: 'Aero Glass және Media Center жоқ базалық үйлік редакция. Терезелер жеңілдетілген Windows Vista Basic стилінде салынады.' },
  },
  'home-premium': {
    en: { label: 'Home Premium', description: 'A home edition with the Aero Glass interface, Windows Media Center, Windows Photo Gallery and DVD burning.' },
    ru: { label: 'Домашняя расширенная', description: 'Домашняя редакция с интерфейсом Aero Glass, Windows Media Center, Windows Photo Gallery и записью DVD.' },
    fr: { label: 'Familiale Premium', description: 'Édition familiale avec l’interface Aero Glass, Windows Media Center, Windows Photo Gallery et la gravure de DVD.' },
    es: { label: 'Home Premium', description: 'Edición para el hogar con la interfaz Aero Glass, Windows Media Center, Windows Photo Gallery y grabación de DVD.' },
    zh: { label: '家庭高级版', description: '家庭版，包含 Aero Glass 界面、Windows 媒体中心、Windows 照片库和 DVD 刻录。' },
    ja: { label: 'ホーム プレミアム', description: 'Aero Glass インターフェイス、Windows Media Center、Windows フォトギャラリー、DVD 書き込みを備えた家庭向けエディションです。' },
    ko: { label: '홈 프리미엄', description: 'Aero Glass 인터페이스, Windows Media Center, Windows 사진 갤러리, DVD 굽기를 갖춘 가정용 에디션입니다.' },
    be: { label: 'Хатняя пашыраная', description: 'Хатняя рэдакцыя з інтэрфейсам Aero Glass, Windows Media Center, Windows Photo Gallery і запісам DVD.' },
    kk: { label: 'Үйлік премиум', description: 'Aero Glass интерфейсі, Windows Media Center, Windows Photo Gallery және DVD жазу бар үйлік редакция.' },
  },
  business: {
    en: { label: 'Business', description: 'A small-business edition: Aero Glass, Active Directory domain join, Remote Desktop and shadow copies of files.' },
    ru: { label: 'Business', description: 'Редакция для малого бизнеса: Aero Glass, домен Active Directory, удалённый рабочий стол и теневые копии файлов.' },
    fr: { label: 'Professionnel', description: 'Édition pour les petites entreprises : Aero Glass, jonction au domaine Active Directory, Bureau à distance et copies fantômes des fichiers.' },
    es: { label: 'Business', description: 'Edición para pequeñas empresas: Aero Glass, unión a dominios de Active Directory, Escritorio remoto y copias de seguridad de archivos.' },
    zh: { label: '商业版', description: '小企业版：Aero Glass、加入 Active Directory 域、远程桌面和文件卷影副本。' },
    ja: { label: 'Business', description: '小規模ビジネス向けエディション。Aero Glass、Active Directory ドメイン参加、リモート デスクトップ、ファイルのシャドウ コピーを備えます。' },
    ko: { label: '비즈니스', description: '소규모 기업용 에디션입니다. Aero Glass, Active Directory 도메인 가입, 원격 데스크톱, 파일 섀도 복사본을 제공합니다.' },
    be: { label: 'Business', description: 'Рэдакцыя для малога бізнесу: Aero Glass, домен Active Directory, аддалены працоўны стол і ценявыя копіі файлаў.' },
    kk: { label: 'Business', description: 'Шағын бизнеске арналған редакция: Aero Glass, Active Directory домені, қашықтан жұмыс үстелі және файлдардың көлеңке көшірмелері.' },
  },
  enterprise: {
    en: { label: 'Enterprise', description: 'An enterprise edition with BitLocker, a multilingual interface and a UNIX application subsystem. Sold only under enterprise licences.' },
    ru: { label: 'Корпоративная', description: 'Корпоративная редакция с BitLocker, многоязычным интерфейсом и подсистемой для UNIX-приложений. Продавалась только по корпоративным лицензиям.' },
    fr: { label: 'Entreprise', description: 'Édition entreprise avec BitLocker, interface multilingue et sous-système pour applications UNIX. Vendue uniquement sous licence entreprise.' },
    es: { label: 'Enterprise', description: 'Edición empresarial con BitLocker, interfaz multilingüe y subsistema para aplicaciones UNIX. Se vendía solo con licencias empresariales.' },
    zh: { label: '企业版', description: '企业版，包含 BitLocker、多语言界面和 UNIX 应用子系统。仅通过企业许可证销售。' },
    ja: { label: 'Enterprise', description: 'BitLocker、多言語インターフェイス、UNIX アプリケーション サブシステムを備えた企業向けエディションです。企業向けライセンスでのみ販売されました。' },
    ko: { label: '엔터프라이즈', description: 'BitLocker, 다국어 인터페이스, UNIX 응용 프로그램 하위 시스템을 갖춘 기업용 에디션입니다. 기업용 라이선스로만 판매되었습니다.' },
    be: { label: 'Карпаратыўная', description: 'Карпаратыўная рэдакцыя з BitLocker, шматмоўным інтэрфейсам і падсістэмай для UNIX-праграм. Продаж толькі па карпаратыўных ліцэнзіях.' },
    kk: { label: 'Корпоративтік', description: 'BitLocker, көптілді интерфейс және UNIX қолданбаларына арналған ішкі жүйесі бар корпоративтік редакция. Тек корпоративтік лицензиямен сатылды.' },
  },
  ultimate: {
    en: { label: 'Ultimate', description: 'The top Windows Vista edition: everything in Home Premium and Enterprise plus the Ultimate Extras.' },
    ru: { label: 'Максимальная', description: 'Максимальная редакция Windows Vista: всё из Home Premium и Enterprise плюс Ultimate Extras.' },
    fr: { label: 'Intégrale', description: 'Édition la plus complète de Windows Vista : tout ce qui est dans Familiale Premium et Entreprise, plus les Ultimate Extras.' },
    es: { label: 'Ultimate', description: 'La edición más completa de Windows Vista: todo lo de Home Premium y Enterprise, más los Ultimate Extras.' },
    zh: { label: '旗舰版', description: 'Windows Vista 的最高版本：包含家庭高级版和企业版的全部功能，另加 Ultimate Extras。' },
    ja: { label: 'Ultimate', description: 'Windows Vista の最上位エディション。Home Premium と Enterprise のすべての機能に加えて Ultimate Extras を備えます。' },
    ko: { label: '얼티밋', description: 'Windows Vista의 최상위 에디션입니다. 홈 프리미엄과 엔터프라이즈의 모든 기능에 Ultimate Extras가 추가됩니다.' },
    be: { label: 'Максімальная', description: 'Максімальная рэдакцыя Windows Vista: усё з Home Premium і Enterprise плюс Ultimate Extras.' },
    kk: { label: 'Ультимейт', description: 'Windows Vista-ның ең толық редакциясы: Home Premium және Enterprise-дің барлық мүмкіндіктері және Ultimate Extras.' },
  },
};

// Windows 98 editions in all nine interface languages (en, ru, fr, es, zh, ja, ko, be, kk).
const WIN98_EDITION_TRANSLATIONS: Record<string, Partial<Record<Language, OsEditionTranslation>>> = {
  'first-edition': {
    en: { label: 'First Edition', description: 'The original retail release of Windows 98 (Build 1998) with Internet Explorer 4.0 integration, USB bus support and the classic teal desktop.' },
    ru: { label: 'Windows 98 First Edition (FE)', description: 'Оригинальный розничный выпуск Windows 98 (Build 1998) с интеграцией Internet Explorer 4.0, поддержкой шины USB и классическим бирюзовым рабочим столом.' },
    fr: { label: 'Première édition', description: "La version commerciale originale de Windows 98 (version 1998) avec l'intégration d'Internet Explorer 4.0, la prise en charge du bus USB et le bureau sarcelle classique." },
    es: { label: 'Primera edición', description: 'La versión comercial original de Windows 98 (compilación 1998) con integración de Internet Explorer 4.0, compatibilidad con el bus USB y el clásico escritorio verde azulado.' },
    zh: { label: '第一版', description: 'Windows 98 的原始零售版本(内部版本 1998),集成了 Internet Explorer 4.0,支持 USB 总线,并带有经典的青色桌面。' },
    ja: { label: 'ファーストエディション', description: 'Internet Explorer 4.0 を統合し、USB バスをサポートした、クラシックな青緑色のデスクトップを持つ Windows 98 のオリジナル小売版(ビルド 1998)。' },
    ko: { label: '퍼스트 에디션', description: 'Internet Explorer 4.0이 통합되고 USB 버스를 지원하며 클래식한 청록색 바탕화면을 가진 Windows 98의 오리지널 소매판(빌드 1998)입니다.' },
    be: { label: 'Першае выданне', description: 'Арыгінальны рознічны выпуск Windows 98 (Build 1998) з інтэграцыяй Internet Explorer 4.0, падтрымкай шыны USB і класічным бірузовым працоўным сталом.' },
    kk: { label: 'Бірінші басылым', description: 'Internet Explorer 4.0 кірістірілген, USB шинасын қолдайтын және классикалық көгілдір жұмыс үстелі бар Windows 98-дің бастапқы бөлшек сауда нұсқасы (Build 1998).' },
  },
  'second-edition': {
    en: { label: 'Second Edition', description: 'The iconic Windows 98 SE release (Build 2222A) with the "Clouds" wallpaper, Internet Connection Sharing (ICS), DirectX 6.1 and an improved WDM driver stack.' },
    ru: { label: 'Windows 98 Second Edition (SE)', description: 'Культовый выпуск Windows 98 SE (Build 2222A) с обоями «Облака», общим доступом к подключению к Интернету (ICS), DirectX 6.1 и улучшенным стеком WDM.' },
    fr: { label: 'Deuxième édition', description: "La version culte Windows 98 SE (version 2222A) avec le fond d'écran « Nuages », le partage de connexion Internet (ICS), DirectX 6.1 et une pile de pilotes WDM améliorée." },
    es: { label: 'Segunda edición', description: 'La icónica versión Windows 98 SE (compilación 2222A) con el fondo de pantalla "Nubes", uso compartido de conexión a Internet (ICS), DirectX 6.1 y una pila de controladores WDM mejorada.' },
    zh: { label: '第二版', description: '标志性的 Windows 98 SE 版本(内部版本 2222A),带有"云彩"壁纸、Internet 连接共享(ICS)、DirectX 6.1 以及改进的 WDM 驱动程序栈。' },
    ja: { label: 'セカンドエディション', description: '「雲」の壁紙、インターネット接続共有(ICS)、DirectX 6.1、改良された WDM ドライバースタックを備えた、象徴的な Windows 98 SE(ビルド 2222A)。' },
    ko: { label: '세컨드 에디션', description: '"구름" 배경화면, 인터넷 연결 공유(ICS), DirectX 6.1, 개선된 WDM 드라이버 스택을 갖춘 상징적인 Windows 98 SE(빌드 2222A)입니다.' },
    be: { label: 'Другое выданне', description: 'Культавы выпуск Windows 98 SE (Build 2222A) з шпалерамі «Аблокі», агульным доступам да падключэння да Інтэрнэту (ICS), DirectX 6.1 і палепшаным стэкам WDM.' },
    kk: { label: 'Екінші басылым', description: '«Бұлттар» тұсқағазы, Интернетке қосылымды ортақ пайдалану (ICS), DirectX 6.1 және жетілдірілген WDM драйверлер стегі бар танымал Windows 98 SE (Build 2222A) нұсқасы.' },
  },
};

// Windows 2000 editions in all nine interface languages (en, ru, fr, es, zh, ja, ko, be, kk).
const WIN2000_EDITION_TRANSLATIONS: Record<string, Partial<Record<Language, OsEditionTranslation>>> = {
  professional: {
    en: { label: 'Professional', description: 'The NT 5.0 desktop operating system (Build 2195) for business workstations, combining the monolithic reliability of the NT kernel with Plug and Play.' },
    ru: { label: 'Windows 2000 Professional', description: 'Настольная операционная система NT 5.0 (Build 2195) для корпоративных рабочих станций, объединившая монолитную надёжность ядра NT и Plug and Play.' },
    fr: { label: 'Professionnel', description: "Le système d'exploitation de bureau NT 5.0 (version 2195) pour les postes de travail professionnels, alliant la fiabilité monolithique du noyau NT au Plug and Play." },
    es: { label: 'Professional', description: 'El sistema operativo de escritorio NT 5.0 (compilación 2195) para estaciones de trabajo empresariales, que combina la fiabilidad monolítica del núcleo NT con Plug and Play.' },
    zh: { label: '专业版', description: '面向企业工作站的 NT 5.0 桌面操作系统(内部版本 2195),集 NT 内核的整体可靠性与即插即用于一体。' },
    ja: { label: 'Professional', description: '企業向けワークステーション向けの NT 5.0 デスクトップ OS(ビルド 2195)。NT カーネルの堅牢性とプラグアンドプレイを両立しています。' },
    ko: { label: 'Professional', description: '기업용 워크스테이션을 위한 NT 5.0 데스크톱 운영 체제(빌드 2195)로, NT 커널의 견고함과 플러그 앤 플레이를 결합했습니다.' },
    be: { label: 'Windows 2000 Professional', description: 'Настольная аперацыйная сістэма NT 5.0 (Build 2195) для карпаратыўных працоўных станцый, якая аб’яднала маналітную надзейнасць ядра NT і Plug and Play.' },
    kk: { label: 'Windows 2000 Professional', description: 'Корпоративтік жұмыс станцияларына арналған, NT ядросының тұтас сенімділігі мен Plug and Play функциясын біріктірген NT 5.0 жұмыс үстелі операциялық жүйесі (Build 2195).' },
  },
  server: {
    en: { label: 'Server', description: 'A multi-purpose network server operating system for file, DNS and web servers, with Active Directory services and support for up to 4 processors.' },
    ru: { label: 'Windows 2000 Server', description: 'Многоцелевая сетевая серверная операционная система для файловых, DNS и веб-серверов с поддержкой служб Active Directory и до 4 процессоров.' },
    fr: { label: 'Serveur', description: "Un système d'exploitation serveur réseau polyvalent pour serveurs de fichiers, DNS et Web, avec les services Active Directory et la prise en charge de 4 processeurs." },
    es: { label: 'Server', description: 'Un sistema operativo de servidor de red multiuso para servidores de archivos, DNS y web, con servicios de Active Directory y compatibilidad para hasta 4 procesadores.' },
    zh: { label: '服务器版', description: '面向文件、DNS 和 Web 服务器的多用途网络服务器操作系统,支持 Active Directory 服务,最多支持 4 个处理器。' },
    ja: { label: 'Server', description: 'ファイル、DNS、Web サーバー向けの多目的ネットワーク サーバー OS。Active Directory サービスと最大 4 プロセッサをサポートします。' },
    ko: { label: 'Server', description: '파일, DNS, 웹 서버를 위한 다목적 네트워크 서버 운영 체제로, Active Directory 서비스와 최대 4개 프로세서를 지원합니다.' },
    be: { label: 'Windows 2000 Server', description: 'Шматмэтавая сеткавая сервернай аперацыйная сістэма для файлавых, DNS і вэб-сервераў з падтрымкай службаў Active Directory і да 4 працэсараў.' },
    kk: { label: 'Windows 2000 Server', description: 'Файл, DNS және веб-серверлеріне арналған, Active Directory қызметтерін және 4 процессорға дейін қолдайтын көп мақсатты желілік сервер операциялық жүйесі.' },
  },
  'advanced-server': {
    en: { label: 'Advanced Server', description: 'A high-performance server edition for two-node high-availability clusters, supporting up to 8 processors and 8 GB of RAM.' },
    ru: { label: 'Windows 2000 Advanced Server', description: 'Высокопроизводительная серверная редакция для двух узловых кластеров высокой доступности и поддержки до 8 процессоров и 8 ГБ ОЗУ.' },
    fr: { label: 'Advanced Server', description: 'Une édition serveur haute performance pour les clusters à haute disponibilité à deux nœuds, prenant en charge jusqu’à 8 processeurs et 8 Go de RAM.' },
    es: { label: 'Advanced Server', description: 'Una edición de servidor de alto rendimiento para clústeres de alta disponibilidad de dos nodos, compatible con hasta 8 procesadores y 8 GB de RAM.' },
    zh: { label: '高级服务器版', description: '面向双节点高可用性群集的高性能服务器版本,最多支持 8 个处理器和 8 GB 内存。' },
    ja: { label: 'Advanced Server', description: '2 ノードの高可用性クラスター向けの高性能サーバー エディション。最大 8 プロセッサ、8 GB の RAM をサポートします。' },
    ko: { label: 'Advanced Server', description: '2노드 고가용성 클러스터를 위한 고성능 서버 에디션으로, 최대 8개 프로세서와 8GB RAM을 지원합니다.' },
    be: { label: 'Windows 2000 Advanced Server', description: 'Высокапрадукцыйная сервернай рэдакцыя для двухвузлавых кластараў высокай даступнасці з падтрымкай да 8 працэсараў і 8 ГБ АЗП.' },
    kk: { label: 'Windows 2000 Advanced Server', description: 'Екі түйінді жоғары қолжетімділік кластерлеріне арналған, 8 процессорға және 8 ГБ жедел жадыға дейін қолдайтын жоғары өнімді сервер редакциясы.' },
  },
  datacenter: {
    en: { label: 'Datacenter Server', description: 'The flagship edition for scalable enterprise datacentres, supporting up to 32 processors and 64 GB of RAM.' },
    ru: { label: 'Windows 2000 Datacenter Server', description: 'Флагманская редакция для масштабируемых корпоративных дата-центров с поддержкой до 32 процессоров и 64 ГБ ОЗУ.' },
    fr: { label: 'Datacenter Server', description: 'L’édition phare pour les centres de données d’entreprise évolutifs, prenant en charge jusqu’à 32 processeurs et 64 Go de RAM.' },
    es: { label: 'Datacenter Server', description: 'La edición insignia para centros de datos empresariales escalables, compatible con hasta 32 procesadores y 64 GB de RAM.' },
    zh: { label: '数据中心服务器版', description: '面向可扩展企业数据中心的旗舰版本,最多支持 32 个处理器和 64 GB 内存。' },
    ja: { label: 'Datacenter Server', description: '拡張性の高い企業向けデータセンター向けのフラッグシップ エディション。最大 32 プロセッサ、64 GB の RAM をサポートします。' },
    ko: { label: 'Datacenter Server', description: '확장 가능한 기업용 데이터 센터를 위한 최상위 에디션으로, 최대 32개 프로세서와 64GB RAM을 지원합니다.' },
    be: { label: 'Windows 2000 Datacenter Server', description: 'Флагманская рэдакцыя для маштабаваных карпаратыўных цэнтраў апрацоўкі даных з падтрымкай да 32 працэсараў і 64 ГБ АЗП.' },
    kk: { label: 'Windows 2000 Datacenter Server', description: 'Масштабталатын корпоративтік деректер орталықтарына арналған, 32 процессорға және 64 ГБ жедел жадыға дейін қолдайтын флагман редакциясы.' },
  },
};

// Windows XP editions in all nine interface languages (en, ru, fr, es, zh, ja, ko, be, kk).
const WINXP_EDITION_TRANSLATIONS: Record<string, Partial<Record<Language, OsEditionTranslation>>> = {
  home: {
    en: { label: 'Home Edition', description: 'The home edition of Windows XP, with the Luna theme, the legendary "Bliss" wallpaper, Fast User Switching and a media centre.' },
    ru: { label: 'Windows XP Home Edition', description: 'Домашняя редакция Windows XP с темой Luna, легендарными обоями «Безмятежность» (Bliss), быстрым переключением пользователей и мультимедийным центром.' },
    fr: { label: 'Édition Familiale', description: "L'édition familiale de Windows XP, avec le thème Luna, le célèbre fond d'écran « Bliss », le changement rapide d'utilisateur et un centre multimédia." },
    es: { label: 'Edición Home', description: 'La edición para el hogar de Windows XP, con el tema Luna, el legendario fondo de pantalla "Bliss", el cambio rápido de usuario y un centro multimedia.' },
    zh: { label: '家庭版', description: 'Windows XP 家庭版,采用 Luna 主题、传奇的"精彩"(Bliss)壁纸、快速用户切换和多媒体中心。' },
    ja: { label: 'Home Edition', description: 'Luna テーマ、伝説の壁紙「至福」(Bliss)、ユーザーの簡易切り替え、メディア センターを備えた Windows XP の家庭向けエディション。' },
    ko: { label: 'Home Edition', description: 'Luna 테마, 전설적인 "행복"(Bliss) 배경화면, 빠른 사용자 전환, 미디어 센터를 갖춘 Windows XP의 가정용 에디션입니다.' },
    be: { label: 'Windows XP Home Edition', description: 'Хатняя рэдакцыя Windows XP з тэмай Luna, легендарнымі шпалерамі «Бесклапотнасць» (Bliss), хуткім пераключэннем карыстальнікаў і мультымедыйным цэнтрам.' },
    kk: { label: 'Windows XP Home Edition', description: 'Luna тақырыбы, аңызға айналған «Бliss» тұсқағазы, пайдаланушыларды жылдам ауыстыру және медиа орталығы бар Windows XP-дің үйлік редакциясы.' },
  },
  professional: {
    en: { label: 'Professional', description: 'The flagship business edition: joining Windows NT/2000/2003 domains, Remote Desktop and the Encrypting File System (EFS).' },
    ru: { label: 'Windows XP Professional', description: 'Флагманская редакция для бизнеса: присоединение к доменам Windows NT/2000/2003, удалённый рабочий стол (Remote Desktop) и шифрованная файловая система EFS.' },
    fr: { label: 'Professionnel', description: "L'édition phare pour les entreprises : jonction aux domaines Windows NT/2000/2003, Bureau à distance et système de fichiers chiffré (EFS)." },
    es: { label: 'Professional', description: 'La edición insignia para empresas: unión a dominios Windows NT/2000/2003, Escritorio remoto y el sistema de archivos cifrado (EFS).' },
    zh: { label: '专业版', description: '面向商业用户的旗舰版本:可加入 Windows NT/2000/2003 域、远程桌面和加密文件系统(EFS)。' },
    ja: { label: 'Professional', description: 'ビジネス向けのフラッグシップ エディション。Windows NT/2000/2003 ドメインへの参加、リモート デスクトップ、暗号化ファイル システム(EFS)を備えます。' },
    ko: { label: 'Professional', description: '비즈니스를 위한 최상위 에디션으로, Windows NT/2000/2003 도메인 가입, 원격 데스크톱, 암호화 파일 시스템(EFS)을 제공합니다.' },
    be: { label: 'Windows XP Professional', description: 'Флагманская рэдакцыя для бізнесу: далучэнне да даменаў Windows NT/2000/2003, аддалены працоўны стол (Remote Desktop) і зашыфраваная файлавая сістэма EFS.' },
    kk: { label: 'Windows XP Professional', description: 'Бизнеске арналған флагман редакция: Windows NT/2000/2003 домендеріне қосылу, қашықтан жұмыс үстелі (Remote Desktop) және шифрланған файл жүйесі (EFS).' },
  },
  'media-center': {
    en: { label: 'Media Center Edition', description: 'A multimedia edition ("Symphony") with the Royale (Energy Blue) theme and a 10-foot UI for use with a TV and remote control.' },
    ru: { label: 'Windows XP Media Center Edition 2005', description: 'Мультимедийная редакция (Symphony) с темой Royale (Energy Blue) и интерфейсом управления 10-foot UI для телевизора и пульта ДУ.' },
    fr: { label: 'Édition Media Center', description: 'Une édition multimédia (« Symphony ») avec le thème Royale (Energy Blue) et une interface « 10-foot UI » pensée pour la télévision et la télécommande.' },
    es: { label: 'Edición Media Center', description: 'Una edición multimedia ("Symphony") con el tema Royale (Energy Blue) y una interfaz "10-foot UI" pensada para el televisor y el mando a distancia.' },
    zh: { label: '媒体中心版', description: '多媒体版本("交响乐"),采用 Royale(能量蓝)主题,并配有适合电视和遥控器操作的"十英尺"界面。' },
    ja: { label: 'Media Center Edition', description: 'Royale(エナジー ブルー)テーマと、テレビ・リモコン操作向けの「10 フィート UI」を備えたマルチメディア エディション(開発コード名 Symphony)。' },
    ko: { label: 'Media Center Edition', description: 'Royale(에너지 블루) 테마와 TV·리모컨 조작을 위한 "10피트 UI"를 갖춘 멀티미디어 에디션(코드명 Symphony)입니다.' },
    be: { label: 'Windows XP Media Center Edition 2005', description: 'Мультымедыйная рэдакцыя (Symphony) з тэмай Royale (Energy Blue) і інтэрфейсам кіравання 10-foot UI для тэлевізара і пульта ДК.' },
    kk: { label: 'Windows XP Media Center Edition 2005', description: 'Royale (Energy Blue) тақырыбы және теледидар мен қашықтан басқару пультіне арналған 10-футтық интерфейсі (10-foot UI) бар мультимедиялық редакция (Symphony).' },
  },
  x64: {
    en: { label: 'Professional x64 Edition', description: 'A 64-bit edition built on the Windows Server 2003 SP1 server kernel, for 64-bit computing and up to 128 GB of RAM.' },
    ru: { label: 'Windows XP Professional x64 Edition', description: '64-битная редакция на базе серверного ядра Windows Server 2003 SP1 для работы с 64-битными вычислениями и ОЗУ до 128 ГБ.' },
    fr: { label: 'Édition Professionnel x64', description: 'Une édition 64 bits basée sur le noyau serveur de Windows Server 2003 SP1, pour le calcul 64 bits et jusqu’à 128 Go de RAM.' },
    es: { label: 'Edición Professional x64', description: 'Una edición de 64 bits basada en el núcleo de servidor de Windows Server 2003 SP1, para computación de 64 bits y hasta 128 GB de RAM.' },
    zh: { label: '专业 x64 版', description: '基于 Windows Server 2003 SP1 服务器内核的 64 位版本,支持 64 位计算和最多 128 GB 内存。' },
    ja: { label: 'Professional x64 Edition', description: 'Windows Server 2003 SP1 のサーバー カーネルをベースにした 64 ビット エディション。64 ビット コンピューティングと最大 128 GB の RAM に対応します。' },
    ko: { label: 'Professional x64 Edition', description: 'Windows Server 2003 SP1의 서버 커널을 기반으로 한 64비트 에디션으로, 64비트 컴퓨팅과 최대 128GB RAM을 지원합니다.' },
    be: { label: 'Windows XP Professional x64 Edition', description: '64-бітная рэдакцыя на базе сервернага ядра Windows Server 2003 SP1 для працы з 64-бітнымі вылічэннямі і АЗП да 128 ГБ.' },
    kk: { label: 'Windows XP Professional x64 Edition', description: 'Windows Server 2003 SP1 сервер ядросы негізіндегі, 64-биттік есептеулер мен 128 ГБ-қа дейінгі жедел жадыға арналған 64-биттік редакция.' },
  },
};

// Windows 7 editions in all nine interface languages (en, ru, fr, es, zh, ja, ko, be, kk).
const WIN7_EDITION_TRANSLATIONS: Record<string, Partial<Record<Language, OsEditionTranslation>>> = {
  starter: {
    en: { label: 'Starter', description: 'The most stripped-down Windows 7 edition: no Aero, 32-bit only and a 2 GB memory limit. Found mainly on budget netbooks.' },
    ru: { label: 'Начальная', description: 'Самая урезанная редакция Windows 7: без Aero, только 32-битная версия и ограничение памяти до 2 ГБ. Встречалась главным образом на бюджетных нетбуках.' },
    fr: { label: 'Starter', description: "L'édition la plus réduite de Windows 7 : sans Aero, uniquement en 32 bits et limitée à 2 Go de mémoire. On la trouvait surtout sur les netbooks d'entrée de gamme." },
    es: { label: 'Starter', description: 'La edición más reducida de Windows 7: sin Aero, solo en 32 bits y con un límite de 2 GB de memoria. Se encontraba principalmente en netbooks económicos.' },
    zh: { label: '初级版', description: 'Windows 7 中功能最精简的版本:无 Aero,仅 32 位,内存上限 2 GB。主要见于廉价上网本。' },
    ja: { label: 'Starter', description: 'Windows 7 の中で最も機能が絞られたエディション。Aero なし、32 ビット版のみ、メモリ上限は 2 GB。主に安価なネットブックに搭載されました。' },
    ko: { label: 'Starter', description: 'Windows 7 중 가장 기능이 축소된 에디션입니다. Aero 없음, 32비트 전용, 메모리 2GB 제한. 주로 저가형 넷북에 탑재되었습니다.' },
    be: { label: 'Пачатковая', description: 'Самая скарочаная рэдакцыя Windows 7: без Aero, толькі 32-бітная версія і абмежаванне памяці да 2 ГБ. Сустракалася галоўным чынам на бюджэтных нэтбуках.' },
    kk: { label: 'Бастапқы', description: 'Windows 7-нің ең қысқартылған редакциясы: Aero жоқ, тек 32-биттік нұсқа және жады шегі 2 ГБ. Негізінен бюджеттік нетбуктерде кездесті.' },
  },
  'home-basic': {
    en: { label: 'Home Basic', description: 'A basic home edition for select markets. Its interface and media features are limited compared to Home Premium.' },
    ru: { label: 'Домашняя базовая', description: 'Базовая домашняя редакция для отдельных рынков. Интерфейс и мультимедийные возможности ограничены по сравнению с Home Premium.' },
    fr: { label: 'Édition Familiale Basique', description: "Une édition familiale de base pour certains marchés. Son interface et ses fonctionnalités multimédias sont limitées par rapport à l'édition Familiale Premium." },
    es: { label: 'Home Basic', description: 'Una edición básica para el hogar destinada a mercados concretos. Su interfaz y funciones multimedia están limitadas en comparación con Home Premium.' },
    zh: { label: '家庭普通版', description: '面向部分市场的基础家庭版。与家庭高级版相比,其界面和多媒体功能有所限制。' },
    ja: { label: 'Home Basic', description: '特定市場向けの基本的な家庭向けエディション。インターフェイスとメディア機能は Home Premium に比べて制限されています。' },
    ko: { label: 'Home Basic', description: '특정 시장을 위한 기본 가정용 에디션입니다. 인터페이스와 미디어 기능이 홈 프리미엄에 비해 제한적입니다.' },
    be: { label: 'Хатняя базавая', description: 'Базавая хатняя рэдакцыя для асобных рынкаў. Інтэрфейс і мультымедыйныя магчымасці абмежаваныя ў параўнанні з Home Premium.' },
    kk: { label: 'Үйлік базалық', description: 'Жекелеген нарықтарға арналған базалық үйлік редакция. Интерфейсі мен мультимедиялық мүмкіндіктері Home Premium-мен салыстырғанда шектеулі.' },
  },
  'home-premium': {
    en: { label: 'Home Premium', description: 'The popular home edition with Aero Glass, extended media features and Windows Media Center.' },
    ru: { label: 'Домашняя расширенная', description: 'Популярная домашняя редакция с Aero Glass, расширенными мультимедийными возможностями и Windows Media Center.' },
    fr: { label: 'Édition Familiale Premium', description: "L'édition familiale populaire avec Aero Glass, des fonctionnalités multimédias étendues et Windows Media Center." },
    es: { label: 'Home Premium', description: 'La popular edición para el hogar con Aero Glass, funciones multimedia ampliadas y Windows Media Center.' },
    zh: { label: '家庭高级版', description: '广受欢迎的家庭版,具有 Aero Glass、扩展的多媒体功能和 Windows 媒体中心。' },
    ja: { label: 'Home Premium', description: 'Aero Glass、拡張されたメディア機能、Windows Media Center を備えた人気の家庭向けエディション。' },
    ko: { label: 'Home Premium', description: 'Aero Glass, 확장된 미디어 기능, Windows Media Center를 갖춘 인기 가정용 에디션입니다.' },
    be: { label: 'Хатняя пашыраная', description: 'Папулярная хатняя рэдакцыя з Aero Glass, пашыранымі мультымедыйнымі магчымасцямі і Windows Media Center.' },
    kk: { label: 'Үйлік премиум', description: 'Aero Glass, кеңейтілген мультимедиялық мүмкіндіктер және Windows Media Center бар танымал үйлік редакция.' },
  },
  professional: {
    en: { label: 'Professional', description: 'An edition for work: domain join, EFS and Windows XP Mode for compatibility with older applications.' },
    ru: { label: 'Профессиональная', description: 'Редакция для работы: присоединение к домену, EFS и Windows XP Mode для совместимости со старыми приложениями.' },
    fr: { label: 'Professionnel', description: "Une édition pour le travail : jonction de domaine, EFS et Windows XP Mode pour la compatibilité avec les anciennes applications." },
    es: { label: 'Professional', description: 'Una edición para el trabajo: unión a dominios, EFS y Windows XP Mode para compatibilidad con aplicaciones antiguas.' },
    zh: { label: '专业版', description: '面向工作场景的版本:支持加入域、EFS 以及用于兼容旧应用程序的 Windows XP 模式。' },
    ja: { label: 'Professional', description: '業務向けのエディション。ドメイン参加、EFS、旧アプリケーションとの互換性のための Windows XP モードを備えます。' },
    ko: { label: 'Professional', description: '업무용 에디션으로, 도메인 가입, EFS, 이전 애플리케이션과의 호환성을 위한 Windows XP 모드를 제공합니다.' },
    be: { label: 'Прафесійная', description: 'Рэдакцыя для працы: далучэнне да дамена, EFS і Windows XP Mode для сумяшчальнасці са старымі праграмамі.' },
    kk: { label: 'Professional', description: 'Жұмысқа арналған редакция: домендерге қосылу, EFS және ескі қолданбалармен үйлесімділікке арналған Windows XP режимі.' },
  },
  enterprise: {
    en: { label: 'Enterprise', description: 'An enterprise edition with BitLocker, AppLocker and centralised deployment and licensing capabilities.' },
    ru: { label: 'Корпоративная', description: 'Корпоративная редакция с BitLocker, AppLocker и возможностями централизованного развертывания и лицензирования.' },
    fr: { label: 'Entreprise', description: "Une édition entreprise avec BitLocker, AppLocker et des capacités de déploiement et de licence centralisées." },
    es: { label: 'Enterprise', description: 'Una edición empresarial con BitLocker, AppLocker y capacidades de implementación y licencias centralizadas.' },
    zh: { label: '企业版', description: '企业版,包含 BitLocker、AppLocker 以及集中部署和许可功能。' },
    ja: { label: 'Enterprise', description: 'BitLocker、AppLocker、集中管理によるデプロイとライセンス機能を備えた企業向けエディション。' },
    ko: { label: 'Enterprise', description: 'BitLocker, AppLocker 및 중앙 집중식 배포·라이선스 기능을 갖춘 기업용 에디션입니다.' },
    be: { label: 'Карпаратыўная', description: 'Карпаратыўная рэдакцыя з BitLocker, AppLocker і магчымасцямі цэнтралізаванага разгортвання і ліцэнзавання.' },
    kk: { label: 'Корпоративтік', description: 'BitLocker, AppLocker және орталықтандырылған орналастыру мен лицензиялау мүмкіндіктері бар корпоративтік редакция.' },
  },
  ultimate: {
    en: { label: 'Ultimate', description: 'The top retail edition, combining the home and business capabilities of Windows 7, including BitLocker and language packs.' },
    ru: { label: 'Максимальная', description: 'Максимальная розничная редакция, объединяющая домашние и корпоративные возможности Windows 7, включая BitLocker и языковые пакеты.' },
    fr: { label: 'Intégrale', description: "L'édition commerciale la plus complète, combinant les capacités familiales et professionnelles de Windows 7, dont BitLocker et les packs linguistiques." },
    es: { label: 'Ultimate', description: 'La edición comercial más completa, que combina las capacidades para el hogar y la empresa de Windows 7, incluidos BitLocker y los paquetes de idiomas.' },
    zh: { label: '旗舰版', description: '零售版中功能最全的版本,集 Windows 7 的家庭版与商业版功能于一体,包括 BitLocker 和语言包。' },
    ja: { label: 'Ultimate', description: 'BitLocker や言語パックを含む、Windows 7 の家庭向けと企業向けの機能を併せ持つ最上位の小売エディション。' },
    ko: { label: 'Ultimate', description: 'BitLocker와 언어 팩을 포함하여 Windows 7의 가정용과 기업용 기능을 모두 결합한 최상위 소매 에디션입니다.' },
    be: { label: 'Максімальная', description: 'Максімальная рознічная рэдакцыя, якая аб’ядноўвае хатнія і карпаратыўныя магчымасці Windows 7, уключаючы BitLocker і моўныя пакеты.' },
    kk: { label: 'Ультимейт', description: 'BitLocker пен тілдік дестелерді қоса алғанда, Windows 7-нің үйлік және корпоративтік мүмкіндіктерін біріктірген ең толық бөлшек сауда редакциясы.' },
  },
  'embedded-standard-2011': {
    en: { label: 'Embedded Standard 2011', description: 'A modular edition based on Windows 7 for ATMs, medical equipment, kiosks and specialised devices. Codenamed Quebec.' },
    ru: { label: 'Windows Embedded Standard 2011 (Quebec)', description: 'Модульная редакция на базе Windows 7 для банкоматов, медицинского оборудования, терминалов и специализированных устройств. Внутреннее имя - Quebec.' },
    fr: { label: 'Embedded Standard 2011', description: 'Une édition modulaire basée sur Windows 7 pour les distributeurs automatiques, le matériel médical, les bornes et les appareils spécialisés. Nom de code Quebec.' },
    es: { label: 'Embedded Standard 2011', description: 'Una edición modular basada en Windows 7 para cajeros automáticos, equipos médicos, quioscos y dispositivos especializados. Nombre en clave Quebec.' },
    zh: { label: '嵌入式标准版 2011', description: '基于 Windows 7 的模块化版本,面向自动取款机、医疗设备、信息亭和专用设备。代号 Quebec。' },
    ja: { label: 'Embedded Standard 2011', description: 'ATM、医療機器、キオスク端末、専用デバイス向けの Windows 7 ベースのモジュール式エディション。開発コード名 Quebec。' },
    ko: { label: 'Embedded Standard 2011', description: 'ATM, 의료 장비, 키오스크, 전용 기기를 위한 Windows 7 기반 모듈형 에디션입니다. 코드명 Quebec.' },
    be: { label: 'Windows Embedded Standard 2011 (Quebec)', description: 'Модульная рэдакцыя на базе Windows 7 для банкаматаў, медыцынскага абсталявання, тэрміналаў і спецыялізаваных прылад. Унутраная назва - Quebec.' },
    kk: { label: 'Windows Embedded Standard 2011 (Quebec)', description: 'Банкоматтарға, медициналық жабдыққа, терминалдарға және арнайы құрылғыларға арналған Windows 7 негізіндегі модульдік редакция. Ішкі атауы - Quebec.' },
  },
  'embedded-compact-7': {
    en: { label: 'Embedded Compact 7', description: 'A separate, compact system in the Windows Embedded family for thin clients and specialised hardware, including ARM devices.' },
    ru: { label: 'Windows Embedded Compact 7 (CE7)', description: 'Отдельная компактная система семейства Windows Embedded для тонких клиентов и специализированного оборудования, в том числе ARM-устройств.' },
    fr: { label: 'Embedded Compact 7', description: 'Un système compact distinct de la famille Windows Embedded pour les clients légers et le matériel spécialisé, y compris les appareils ARM.' },
    es: { label: 'Embedded Compact 7', description: 'Un sistema compacto independiente de la familia Windows Embedded para clientes ligeros y hardware especializado, incluidos dispositivos ARM.' },
    zh: { label: '嵌入式精简版 7', description: 'Windows Embedded 系列中独立的精简系统,面向瘦客户端和专用硬件,包括 ARM 设备。' },
    ja: { label: 'Embedded Compact 7', description: 'シン クライアントや ARM デバイスを含む専用ハードウェア向けの、Windows Embedded ファミリーの独立したコンパクト システム。' },
    ko: { label: 'Embedded Compact 7', description: '씬 클라이언트 및 ARM 기기를 포함한 전용 하드웨어를 위한, Windows Embedded 제품군의 독립된 소형 시스템입니다.' },
    be: { label: 'Windows Embedded Compact 7 (CE7)', description: 'Асобная кампактная сістэма сямейства Windows Embedded для тонкіх кліентаў і спецыялізаванага абсталявання, у тым ліку ARM-прылад.' },
    kk: { label: 'Windows Embedded Compact 7 (CE7)', description: 'ARM құрылғыларын қоса, жұқа клиенттерге және арнайы жабдыққа арналған Windows Embedded тобының жеке ықшам жүйесі.' },
  },
  'embedded-posready-7': {
    en: { label: 'Embedded POSReady 7', description: 'A specialised edition for POS terminals, cash registers, kiosks and service equipment, based on Windows 7 Professional SP1 technology.' },
    ru: { label: 'Windows Embedded POSReady 7', description: 'Специализированная редакция для POS-терминалов, касс, киосков и сервисного оборудования. Базируется на технологиях Windows 7 Professional SP1.' },
    fr: { label: 'Embedded POSReady 7', description: 'Une édition spécialisée pour les terminaux de point de vente, les caisses, les bornes et les équipements de service, basée sur Windows 7 Professionnel SP1.' },
    es: { label: 'Embedded POSReady 7', description: 'Una edición especializada para terminales de punto de venta, cajas registradoras, quioscos y equipos de servicio, basada en Windows 7 Professional SP1.' },
    zh: { label: '嵌入式 POSReady 7', description: '面向 POS 终端、收银机、信息亭和服务设备的专用版本,基于 Windows 7 专业版 SP1 技术。' },
    ja: { label: 'Embedded POSReady 7', description: 'POS 端末、レジ、キオスク端末、サービス機器向けの専用エディション。Windows 7 Professional SP1 の技術をベースにしています。' },
    ko: { label: 'Embedded POSReady 7', description: 'POS 단말기, 금전 등록기, 키오스크, 서비스 장비를 위한 전용 에디션으로, Windows 7 Professional SP1 기술을 기반으로 합니다.' },
    be: { label: 'Windows Embedded POSReady 7', description: 'Спецыялізаваная рэдакцыя для POS-тэрміналаў, кас, кіёскаў і сервіснага абсталявання. Базуецца на тэхналогіях Windows 7 Professional SP1.' },
    kk: { label: 'Windows Embedded POSReady 7', description: 'POS-терминалдарға, кассаларға, дүңгіршектерге және қызмет көрсету жабдығына арналған мамандандырылған редакция. Windows 7 Professional SP1 технологияларына негізделген.' },
  },
};

// Windows 8 / 8.1 editions in all nine interface languages (en, ru, fr, es, zh, ja, ko, be, kk).
const WIN8_EDITION_TRANSLATIONS: Record<string, Partial<Record<Language, OsEditionTranslation>>> = {
  core: {
    en: { label: 'Core', description: 'The basic edition of Windows 8 for home computers and ordinary laptops.' },
    ru: { label: 'Windows 8', description: 'Базовая редакция Windows 8 для домашних компьютеров и обычных ноутбуков.' },
    fr: { label: 'Core', description: "L'édition de base de Windows 8 pour les ordinateurs familiaux et les ordinateurs portables classiques." },
    es: { label: 'Core', description: 'La edición básica de Windows 8 para equipos domésticos y portátiles comunes.' },
    zh: { label: '核心版', description: '面向家庭电脑和普通笔记本电脑的 Windows 8 基础版本。' },
    ja: { label: 'Core', description: '家庭用 PC や一般的なノート PC 向けの Windows 8 の基本エディション。' },
    ko: { label: 'Core', description: '가정용 컴퓨터와 일반 노트북을 위한 Windows 8의 기본 에디션입니다.' },
    be: { label: 'Windows 8', description: 'Базавая рэдакцыя Windows 8 для хатніх камп’ютараў і звычайных ноўтбукаў.' },
    kk: { label: 'Windows 8', description: 'Үй компьютерлері мен қарапайым ноутбуктерге арналған Windows 8-дің базалық редакциясы.' },
  },
  pro: {
    en: { label: 'Pro', description: 'An advanced edition with BitLocker, Hyper-V, domain join and Remote Desktop.' },
    ru: { label: 'Windows 8 Профессиональная', description: 'Расширенная редакция с BitLocker, Hyper-V, присоединением к домену и удаленным рабочим столом.' },
    fr: { label: 'Pro', description: 'Une édition avancée avec BitLocker, Hyper-V, jonction de domaine et Bureau à distance.' },
    es: { label: 'Pro', description: 'Una edición avanzada con BitLocker, Hyper-V, unión a dominios y Escritorio remoto.' },
    zh: { label: '专业版', description: '增强版本,包含 BitLocker、Hyper-V、域加入和远程桌面功能。' },
    ja: { label: 'Pro', description: 'BitLocker、Hyper-V、ドメイン参加、リモート デスクトップを備えた上位エディション。' },
    ko: { label: 'Pro', description: 'BitLocker, Hyper-V, 도메인 가입, 원격 데스크톱을 갖춘 상위 에디션입니다.' },
    be: { label: 'Windows 8 Прафесійная', description: 'Пашыраная рэдакцыя з BitLocker, Hyper-V, далучэннем да дамена і аддаленым працоўным сталом.' },
    kk: { label: 'Windows 8 Professional', description: 'BitLocker, Hyper-V, доменге қосылу және қашықтан жұмыс үстелі бар кеңейтілген редакция.' },
  },
  enterprise: {
    en: { label: 'Enterprise', description: 'An enterprise edition with DirectAccess, BranchCache and extra management tools.' },
    ru: { label: 'Windows 8 Корпоративная', description: 'Корпоративная редакция с DirectAccess, BranchCache и дополнительными средствами управления.' },
    fr: { label: 'Entreprise', description: 'Une édition entreprise avec DirectAccess, BranchCache et des outils de gestion supplémentaires.' },
    es: { label: 'Enterprise', description: 'Una edición empresarial con DirectAccess, BranchCache y herramientas de administración adicionales.' },
    zh: { label: '企业版', description: '企业版,包含 DirectAccess、BranchCache 和额外的管理工具。' },
    ja: { label: 'Enterprise', description: 'DirectAccess、BranchCache、追加の管理ツールを備えた企業向けエディション。' },
    ko: { label: 'Enterprise', description: 'DirectAccess, BranchCache 및 추가 관리 도구를 갖춘 기업용 에디션입니다.' },
    be: { label: 'Windows 8 Карпаратыўная', description: 'Карпаратыўная рэдакцыя з DirectAccess, BranchCache і дадатковымі сродкамі кіравання.' },
    kk: { label: 'Windows 8 Enterprise', description: 'DirectAccess, BranchCache және қосымша басқару құралдары бар корпоративтік редакция.' },
  },
  rt: {
    en: { label: 'RT', description: 'An edition for ARM processors. Ordinary Win32 programs could not be installed; the main app channel was the Windows Store.' },
    ru: { label: 'Windows RT', description: 'Редакция для ARM-процессоров. Обычные Win32-программы на ней не устанавливались; основной канал приложений - Windows Store.' },
    fr: { label: 'RT', description: "Une édition pour processeurs ARM. Les programmes Win32 ordinaires ne pouvaient pas y être installés ; le canal d'applications principal était le Windows Store." },
    es: { label: 'RT', description: 'Una edición para procesadores ARM. No se podían instalar programas Win32 habituales; el canal principal de aplicaciones era la Windows Store.' },
    zh: { label: 'RT 版', description: '面向 ARM 处理器的版本。普通的 Win32 程序无法在其上安装;主要的应用获取渠道是 Windows 应用商店。' },
    ja: { label: 'RT', description: 'ARM プロセッサ向けのエディション。通常の Win32 プログラムはインストールできず、主なアプリ入手経路は Windows ストアでした。' },
    ko: { label: 'RT', description: 'ARM 프로세서용 에디션입니다. 일반 Win32 프로그램은 설치할 수 없었으며, 주요 앱 경로는 Windows 스토어였습니다.' },
    be: { label: 'Windows RT', description: 'Рэдакцыя для ARM-працэсараў. Звычайныя Win32-праграмы на ёй не ўсталёўваліся; асноўны канал праграм - Windows Store.' },
    kk: { label: 'Windows RT', description: 'ARM процессорларына арналған редакция. Әдеттегі Win32 бағдарламалары орнатылмады; негізгі қолданба арнасы - Windows Store.' },
  },
  n: {
    en: { label: 'N', description: 'A European variant without Windows Media Player and a number of other media components.' },
    ru: { label: 'Windows 8 N', description: 'Европейская вариация без Windows Media Player и ряда мультимедийных компонентов.' },
    fr: { label: 'N', description: 'Une variante européenne sans Windows Media Player ni plusieurs autres composants multimédias.' },
    es: { label: 'N', description: 'Una variante europea sin Windows Media Player y sin varios otros componentes multimedia.' },
    zh: { label: 'N 版', description: '欧洲地区变体,不含 Windows Media Player 及部分多媒体组件。' },
    ja: { label: 'N', description: 'Windows Media Player や他のいくつかのメディア コンポーネントを含まない、欧州向けのバリエーション。' },
    ko: { label: 'N', description: 'Windows Media Player 및 기타 여러 미디어 구성 요소가 제외된 유럽 지역용 버전입니다.' },
    be: { label: 'Windows 8 N', description: 'Еўрапейская варыяцыя без Windows Media Player і шэрага мультымедыйных кампанентаў.' },
    kk: { label: 'Windows 8 N', description: 'Windows Media Player және бірқатар мультимедиялық компоненттер жоқ еуропалық нұсқа.' },
  },
  'pro-n': {
    en: { label: 'Pro N', description: 'A European Professional variant without Windows Media Player and related media components.' },
    ru: { label: 'Windows 8 Pro N', description: 'Профессиональная европейская вариация без Windows Media Player и связанных мультимедийных компонентов.' },
    fr: { label: 'Pro N', description: 'Une variante européenne de l’édition Pro sans Windows Media Player ni les composants multimédias associés.' },
    es: { label: 'Pro N', description: 'Una variante europea de la edición Pro sin Windows Media Player ni los componentes multimedia relacionados.' },
    zh: { label: '专业 N 版', description: '欧洲地区专业版变体,不含 Windows Media Player 及相关多媒体组件。' },
    ja: { label: 'Pro N', description: 'Windows Media Player と関連メディア コンポーネントを含まない、欧州向けの Professional バリエーション。' },
    ko: { label: 'Pro N', description: 'Windows Media Player 및 관련 미디어 구성 요소가 제외된 유럽 지역용 Professional 버전입니다.' },
    be: { label: 'Windows 8 Pro N', description: 'Прафесійная еўрапейская варыяцыя без Windows Media Player і звязаных мультымедыйных кампанентаў.' },
    kk: { label: 'Windows 8 Pro N', description: 'Windows Media Player және онымен байланысты мультимедиялық компоненттер жоқ еуропалық Professional нұсқасы.' },
  },
  'enterprise-n': {
    en: { label: 'Enterprise N', description: 'A European Enterprise variant without Windows Media Player and related media components.' },
    ru: { label: 'Windows 8 Enterprise N', description: 'Корпоративная европейская вариация без Windows Media Player и связанных мультимедийных компонентов.' },
    fr: { label: 'Entreprise N', description: 'Une variante européenne de l’édition Entreprise sans Windows Media Player ni les composants multimédias associés.' },
    es: { label: 'Enterprise N', description: 'Una variante europea de la edición Enterprise sin Windows Media Player ni los componentes multimedia relacionados.' },
    zh: { label: '企业 N 版', description: '欧洲地区企业版变体,不含 Windows Media Player 及相关多媒体组件。' },
    ja: { label: 'Enterprise N', description: 'Windows Media Player と関連メディア コンポーネントを含まない、欧州向けの Enterprise バリエーション。' },
    ko: { label: 'Enterprise N', description: 'Windows Media Player 및 관련 미디어 구성 요소가 제외된 유럽 지역용 Enterprise 버전입니다.' },
    be: { label: 'Windows 8 Enterprise N', description: 'Карпаратыўная еўрапейская варыяцыя без Windows Media Player і звязаных мультымедыйных кампанентаў.' },
    kk: { label: 'Windows 8 Enterprise N', description: 'Windows Media Player және онымен байланысты мультимедиялық компоненттер жоқ еуропалық Enterprise нұсқасы.' },
  },
  'single-language': {
    en: { label: 'Single Language', description: 'An OEM edition built for a single interface language, often preinstalled on budget laptops.' },
    ru: { label: 'Windows 8 Single Language', description: 'OEM-редакция, рассчитанная на один язык интерфейса и часто предустанавливавшаяся на недорогие ноутбуки.' },
    fr: { label: 'Monolingue', description: 'Une édition OEM conçue pour une seule langue d’interface, souvent préinstallée sur des ordinateurs portables bon marché.' },
    es: { label: 'Un solo idioma', description: 'Una edición OEM pensada para un único idioma de interfaz, a menudo preinstalada en portátiles económicos.' },
    zh: { label: '单语言版', description: '面向单一界面语言的 OEM 版本,常预装于廉价笔记本电脑。' },
    ja: { label: 'Single Language', description: '単一のインターフェイス言語向けに作られた OEM エディション。安価なノート PC に初期導入されることが多い。' },
    ko: { label: 'Single Language', description: '단일 인터페이스 언어용으로 만들어진 OEM 에디션으로, 주로 저가형 노트북에 미리 설치되었습니다.' },
    be: { label: 'Windows 8 Single Language', description: 'OEM-рэдакцыя, разлічаная на адну мову інтэрфейсу і часта папярэдне ўсталёўвалася на недарагія ноўтбукі.' },
    kk: { label: 'Windows 8 Single Language', description: 'Бір интерфейс тіліне арналған, арзан ноутбуктерге жиі алдын ала орнатылатын OEM редакциясы.' },
  },
  'with-bing': {
    en: { label: 'with Bing', description: 'An OEM variant for budget devices, carrying Microsoft\u2019s requirement to use Bing as the default search.' },
    ru: { label: 'Windows 8 with Bing', description: 'OEM-вариация для недорогих устройств с требованиями Microsoft к поиску Bing по умолчанию.' },
    fr: { label: 'avec Bing', description: 'Une variante OEM pour les appareils d’entrée de gamme, soumise à l’exigence de Microsoft d’utiliser Bing comme moteur de recherche par défaut.' },
    es: { label: 'con Bing', description: 'Una variante OEM para dispositivos económicos, sujeta al requisito de Microsoft de usar Bing como buscador predeterminado.' },
    zh: { label: '含 Bing 版', description: '面向廉价设备的 OEM 变体,须遵循微软将 Bing 设为默认搜索引擎的要求。' },
    ja: { label: 'with Bing', description: '既定の検索を Bing とする Microsoft の要件を伴う、安価なデバイス向けの OEM バリエーション。' },
    ko: { label: 'with Bing', description: 'Microsoft의 Bing 기본 검색 요구 사항이 적용된, 저가형 기기를 위한 OEM 버전입니다.' },
    be: { label: 'Windows 8 with Bing', description: 'OEM-варыяцыя для недарагіх прылад з патрабаваннямі Microsoft да пошуку Bing па змаўчанні.' },
    kk: { label: 'Windows 8 with Bing', description: 'Microsoft-тың әдепкі іздеу жүйесі ретінде Bing-ті пайдалану талабы бар, арзан құрылғыларға арналған OEM нұсқасы.' },
  },
  'v81-core': {
    en: { label: '8.1', description: 'The basic Windows 8.1 edition \u2014 a refinement of Windows 8 with a reworked interface and the return of the Start button.' },
    ru: { label: 'Windows 8.1', description: 'Базовая редакция Windows 8.1 - развитие Windows 8 с доработанным интерфейсом и возвратом кнопки Пуск.' },
    fr: { label: '8.1', description: "L'édition de base de Windows 8.1, une évolution de Windows 8 avec une interface retravaillée et le retour du bouton Démarrer." },
    es: { label: '8.1', description: 'La edición básica de Windows 8.1, una evolución de Windows 8 con una interfaz renovada y el regreso del botón Inicio.' },
    zh: { label: '8.1 核心版', description: 'Windows 8.1 的基础版本——在 Windows 8 基础上改进了界面,并带回了"开始"按钮。' },
    ja: { label: '8.1', description: 'インターフェイスが見直され、スタート ボタンが復活した、Windows 8 を発展させた Windows 8.1 の基本エディション。' },
    ko: { label: '8.1', description: '인터페이스가 개선되고 시작 버튼이 돌아온, Windows 8의 발전된 형태인 Windows 8.1의 기본 에디션입니다.' },
    be: { label: 'Windows 8.1', description: 'Базавая рэдакцыя Windows 8.1 - развіццё Windows 8 з дапрацаваным інтэрфейсам і вяртаннем кнопкі Пуск.' },
    kk: { label: 'Windows 8.1', description: 'Жетілдірілген интерфейсі және «Бастау» түймесінің қайтарылуымен ерекшеленетін, Windows 8-дің дамыған түрі болатын Windows 8.1-дің базалық редакциясы.' },
  },
  'v81-pro': {
    en: { label: '8.1 Pro', description: 'The Professional edition of Windows 8.1 with domain join, BitLocker, Hyper-V and Remote Desktop.' },
    ru: { label: 'Windows 8.1 Профессиональная', description: 'Профессиональная редакция Windows 8.1 с доменом, BitLocker, Hyper-V и удаленным рабочим столом.' },
    fr: { label: '8.1 Pro', description: "L'édition Professionnel de Windows 8.1 avec jonction de domaine, BitLocker, Hyper-V et Bureau à distance." },
    es: { label: '8.1 Pro', description: 'La edición Professional de Windows 8.1 con unión a dominios, BitLocker, Hyper-V y Escritorio remoto.' },
    zh: { label: '8.1 专业版', description: 'Windows 8.1 专业版,支持域加入、BitLocker、Hyper-V 和远程桌面。' },
    ja: { label: '8.1 Pro', description: 'ドメイン参加、BitLocker、Hyper-V、リモート デスクトップを備えた Windows 8.1 の Professional エディション。' },
    ko: { label: '8.1 Pro', description: '도메인 가입, BitLocker, Hyper-V, 원격 데스크톱을 갖춘 Windows 8.1의 Professional 에디션입니다.' },
    be: { label: 'Windows 8.1 Прафесійная', description: 'Прафесійная рэдакцыя Windows 8.1 з даменам, BitLocker, Hyper-V і аддаленым працоўным сталом.' },
    kk: { label: 'Windows 8.1 Professional', description: 'Доменге қосылу, BitLocker, Hyper-V және қашықтан жұмыс үстелі бар Windows 8.1-дің Professional редакциясы.' },
  },
  'v81-enterprise': {
    en: { label: '8.1 Enterprise', description: 'The Enterprise edition of Windows 8.1 with extended management and networking features.' },
    ru: { label: 'Windows 8.1 Корпоративная', description: 'Корпоративная редакция Windows 8.1 с расширенными средствами управления и сетевыми функциями.' },
    fr: { label: '8.1 Entreprise', description: "L'édition Entreprise de Windows 8.1 avec des fonctionnalités de gestion et de réseau étendues." },
    es: { label: '8.1 Enterprise', description: 'La edición Enterprise de Windows 8.1 con funciones de administración y red ampliadas.' },
    zh: { label: '8.1 企业版', description: 'Windows 8.1 企业版,具有增强的管理和网络功能。' },
    ja: { label: '8.1 Enterprise', description: '拡張された管理機能とネットワーク機能を備えた Windows 8.1 の Enterprise エディション。' },
    ko: { label: '8.1 Enterprise', description: '확장된 관리 및 네트워크 기능을 갖춘 Windows 8.1의 Enterprise 에디션입니다.' },
    be: { label: 'Windows 8.1 Карпаратыўная', description: 'Карпаратыўная рэдакцыя Windows 8.1 з пашыранымі сродкамі кіравання і сеткавымі функцыямі.' },
    kk: { label: 'Windows 8.1 Enterprise', description: 'Кеңейтілген басқару және желілік мүмкіндіктері бар Windows 8.1-дің Enterprise редакциясы.' },
  },
  'v81-rt': {
    en: { label: 'RT 8.1', description: 'An updated ARM edition for Windows RT family devices.' },
    ru: { label: 'Windows RT 8.1', description: 'Обновленная ARM-редакция для устройств семейства Windows RT.' },
    fr: { label: 'RT 8.1', description: 'Une édition ARM mise à jour pour les appareils de la famille Windows RT.' },
    es: { label: 'RT 8.1', description: 'Una edición ARM actualizada para los dispositivos de la familia Windows RT.' },
    zh: { label: 'RT 8.1', description: '面向 Windows RT 系列设备的更新版 ARM 版本。' },
    ja: { label: 'RT 8.1', description: 'Windows RT ファミリーのデバイス向けに更新された ARM エディション。' },
    ko: { label: 'RT 8.1', description: 'Windows RT 제품군 기기를 위한 업데이트된 ARM 에디션입니다.' },
    be: { label: 'Windows RT 8.1', description: 'Абноўленая ARM-рэдакцыя для прылад сямейства Windows RT.' },
    kk: { label: 'Windows RT 8.1', description: 'Windows RT тобындағы құрылғыларға арналған жаңартылған ARM редакциясы.' },
  },
  'v81-with-bing': {
    en: { label: '8.1 with Bing', description: 'An OEM variant of Windows 8.1 for budget devices, with Bing as the default search.' },
    ru: { label: 'Windows 8.1 with Bing', description: 'OEM-вариация Windows 8.1 для недорогих устройств с Bing как поиском по умолчанию.' },
    fr: { label: '8.1 avec Bing', description: 'Une variante OEM de Windows 8.1 pour les appareils d’entrée de gamme, avec Bing comme moteur de recherche par défaut.' },
    es: { label: '8.1 con Bing', description: 'Una variante OEM de Windows 8.1 para dispositivos económicos, con Bing como buscador predeterminado.' },
    zh: { label: '8.1 含 Bing 版', description: '面向廉价设备的 Windows 8.1 OEM 变体,默认搜索引擎为 Bing。' },
    ja: { label: '8.1 with Bing', description: '既定の検索を Bing とする、安価なデバイス向けの Windows 8.1 OEM バリエーション。' },
    ko: { label: '8.1 with Bing', description: '기본 검색이 Bing으로 설정된, 저가형 기기를 위한 Windows 8.1 OEM 버전입니다.' },
    be: { label: 'Windows 8.1 with Bing', description: 'OEM-варыяцыя Windows 8.1 для недарагіх прылад з Bing як пошукам па змаўчанні.' },
    kk: { label: 'Windows 8.1 with Bing', description: 'Әдепкі іздеу жүйесі Bing болатын, арзан құрылғыларға арналған Windows 8.1 OEM нұсқасы.' },
  },
};

// Ubuntu desktop editions in all nine interface languages (en, ru, fr, es, zh, ja, ko, be, kk).
const UBUNTU_EDITION_TRANSLATIONS: Record<string, Partial<Record<Language, OsEditionTranslation>>> = {
  gnome: {
    en: { label: 'GNOME', description: 'The default Ubuntu desktop on the GNOME shell: the top bar, the dock and the Yaru look.' },
    ru: { label: 'GNOME', description: 'Стандартный рабочий стол Ubuntu на оболочке GNOME: верхняя панель, док и оформление Yaru.' },
    fr: { label: 'GNOME', description: 'Bureau Ubuntu par défaut, basé sur l’interface GNOME : barre supérieure, dock et apparence Yaru.' },
    es: { label: 'GNOME', description: 'Escritorio predeterminado de Ubuntu sobre la interfaz GNOME: barra superior, dock y aspecto Yaru.' },
    zh: { label: 'GNOME', description: '基于 GNOME 桌面环境的默认 Ubuntu 桌面：顶部栏、程序坞和 Yaru 外观。' },
    ja: { label: 'GNOME', description: 'GNOME シェルを使う標準の Ubuntu デスクトップです。上部バー、ドック、Yaru の外観を備えます。' },
    ko: { label: 'GNOME', description: 'GNOME 셸을 사용하는 기본 Ubuntu 데스크톱입니다. 상단 막대, 독, Yaru 모양을 갖추고 있습니다.' },
    be: { label: 'GNOME', description: 'Стандартны рабочы стол Ubuntu на абалонцы GNOME: верхняя панэль, док і афармленне Yaru.' },
    kk: { label: 'GNOME', description: 'GNOME қабығындағы әдепкі Ubuntu жұмыс үстелі: жоғарғы жолақ, док және Yaru безендіруі.' },
  },
  xfce: {
    en: { label: 'Xfce', description: 'Ubuntu with the Xfce desktop environment. The cursors use the Xfce set; the panel and window frames still show the shared Ubuntu look.' },
    ru: { label: 'Xfce', description: 'Ubuntu с рабочим столом Xfce. Курсоры взяты из набора Xfce; панель и рамки окон пока в общем оформлении Ubuntu.' },
    fr: { label: 'Xfce', description: 'Ubuntu avec l’environnement de bureau Xfce. Les curseurs viennent du jeu Xfce ; le panneau et les cadres de fenêtres gardent l’apparence Ubuntu commune.' },
    es: { label: 'Xfce', description: 'Ubuntu con el entorno de escritorio Xfce. Los cursores usan el conjunto de Xfce; el panel y los marcos de ventana mantienen el aspecto común de Ubuntu.' },
    zh: { label: 'Xfce', description: '使用 Xfce 桌面环境的 Ubuntu。光标使用 Xfce 光标集；面板和窗口边框仍为 Ubuntu 通用外观。' },
    ja: { label: 'Xfce', description: 'Xfce デスクトップ環境を使う Ubuntu です。カーソルは Xfce のセットを使い、パネルとウィンドウ枠は共通の Ubuntu の外観のままです。' },
    ko: { label: 'Xfce', description: 'Xfce 데스크톱 환경을 사용하는 Ubuntu입니다. 커서는 Xfce 세트를 사용하며, 패널과 창 테두리는 공통 Ubuntu 모양을 유지합니다.' },
    be: { label: 'Xfce', description: 'Ubuntu з асяроддзем працоўнага стала Xfce. Курсоры — з набору Xfce; панэль і рамкі вокнаў пакуль у агульным афармленні Ubuntu.' },
    kk: { label: 'Xfce', description: 'Xfce жұмыс үстелі ортасы бар Ubuntu. Курсорлар Xfce жинағынан алынған; панель мен терезе жиектері әлі ортақ Ubuntu безендіруінде.' },
  },
};

export const OS_EDITIONS: Record<EditionProfileId, OsEdition[]> = {
  'win-98': [
    {
      id: 'first-edition',
      label: 'First Edition',
      translations: WIN98_EDITION_TRANSLATIONS['first-edition'],
      labelRu: 'Windows 98 First Edition (FE)',
      descriptionRu: 'Оригинальный розничный выпуск Windows 98 (Build 1998) с интеграцией Internet Explorer 4.0, поддержкой шины USB и классическим бирюзовым рабочим столом.',
      backgroundColor: '#008080',
      buildNumber: 'Build 1998',
    },
    {
      id: 'second-edition',
      label: 'Second Edition',
      translations: WIN98_EDITION_TRANSLATIONS['second-edition'],
      labelRu: 'Windows 98 Second Edition (SE)',
      descriptionRu: 'Культовый выпуск Windows 98 SE (Build 2222A) с обоями «Облака», общим доступом к подключению к Интернету (ICS), DirectX 6.1 и улучшенным стеком WDM.',
      wallpaper: win98Clouds,
      backgroundColor: '#008080',
      buildNumber: 'Build 2222A',
    },
  ],
  win2000: [
    {
      id: 'professional',
      label: 'Professional',
      translations: WIN2000_EDITION_TRANSLATIONS['professional'],
      labelRu: 'Windows 2000 Professional',
      descriptionRu: 'Настольная операционная система NT 5.0 (Build 2195) для корпоративных рабочих станций, объединившая монолитную надёжность ядра NT и Plug and Play.',
      backgroundColor: '#3a6ea5',
      buildNumber: 'Build 2195: Service Pack 4',
    },
    {
      id: 'server',
      label: 'Server',
      translations: WIN2000_EDITION_TRANSLATIONS['server'],
      labelRu: 'Windows 2000 Server',
      descriptionRu: 'Многоцелевая сетевая серверная операционная система для файловых, DNS и веб-серверов с поддержкой служб Active Directory и до 4 процессоров.',
      backgroundColor: '#1c3f6e',
      buildNumber: 'Build 2195: Server',
    },
    {
      id: 'advanced-server',
      label: 'Advanced Server',
      translations: WIN2000_EDITION_TRANSLATIONS['advanced-server'],
      labelRu: 'Windows 2000 Advanced Server',
      descriptionRu: 'Высокопроизводительная серверная редакция для двух узловых кластеров высокой доступности и поддержки до 8 процессоров и 8 ГБ ОЗУ.',
      backgroundColor: '#152238',
      buildNumber: 'Build 2195: Adv Server',
    },
    {
      id: 'datacenter',
      label: 'Datacenter Server',
      translations: WIN2000_EDITION_TRANSLATIONS['datacenter'],
      labelRu: 'Windows 2000 Datacenter Server',
      descriptionRu: 'Флагманская редакция для масштабируемых корпоративных дата-центров с поддержкой до 32 процессоров и 64 ГБ ОЗУ.',
      backgroundColor: '#0f172a',
      buildNumber: 'Build 2195: Datacenter',
    },
  ],
  'win-xp': [
    {
      id: 'home',
      label: 'Home Edition',
      translations: WINXP_EDITION_TRANSLATIONS['home'],
      labelRu: 'Windows XP Home Edition',
      descriptionRu: 'Домашняя редакция Windows XP с темой Luna, легендарными обоями «Безмятежность» (Bliss), быстрым переключением пользователей и мультимедийным центром.',
      wallpaper: winxpBliss,
      buildNumber: 'Build 2600.xpsp_sp3_qfe',
    },
    {
      id: 'professional',
      label: 'Professional',
      translations: WINXP_EDITION_TRANSLATIONS['professional'],
      labelRu: 'Windows XP Professional',
      descriptionRu: 'Флагманская редакция для бизнеса: присоединение к доменам Windows NT/2000/2003, удалённый рабочий стол (Remote Desktop) и шифрованная файловая система EFS.',
      wallpaper: winxpBliss,
      buildNumber: 'Build 2600.xpsp_sp3_gdr',
    },
    {
      id: 'media-center',
      label: 'Media Center Edition',
      translations: WINXP_EDITION_TRANSLATIONS['media-center'],
      labelRu: 'Windows XP Media Center Edition 2005',
      descriptionRu: 'Мультимедийная редакция (Symphony) с темой Royale (Energy Blue) и интерфейсом управления 10-foot UI для телевизора и пульта ДУ.',
      wallpaper: winxpBliss,
      buildNumber: 'Build 2600: Symphony (MCE 2005)',
    },
    {
      id: 'x64',
      label: 'Professional x64 Edition',
      translations: WINXP_EDITION_TRANSLATIONS['x64'],
      labelRu: 'Windows XP Professional x64 Edition',
      descriptionRu: '64-битная редакция на базе серверного ядра Windows Server 2003 SP1 для работы с 64-битными вычислениями и ОЗУ до 128 ГБ.',
      wallpaper: winxpBliss,
      buildNumber: 'Build 3790.srv03_sp2_rtm',
    },
  ],
  vista: [
    {
      id: 'starter',
      label: 'Starter',
      translations: VISTA_EDITION_TRANSLATIONS['starter'],
      labelRu: 'Начальная',
      descriptionRu: 'Урезанная редакция Windows Vista для развивающихся рынков: без Aero, не более трёх одновременно запущенных программ и 1 ГБ памяти. Оформление Windows Vista Basic.',
      backgroundColor: '#1b6c8f',
      buildNumber: 'Build 6002: Service Pack 2',
    },
    {
      id: 'home-basic',
      label: 'Home Basic',
      translations: VISTA_EDITION_TRANSLATIONS['home-basic'],
      labelRu: 'Домашняя базовая',
      descriptionRu: 'Базовая домашняя редакция без Aero Glass и Media Center. Окна рисуются в упрощённом стиле Windows Vista Basic.',
      buildNumber: 'Build 6002: Service Pack 2',
    },
    {
      id: 'home-premium',
      label: 'Home Premium',
      translations: VISTA_EDITION_TRANSLATIONS['home-premium'],
      labelRu: 'Домашняя расширенная',
      descriptionRu: 'Домашняя редакция с интерфейсом Aero Glass, Windows Media Center, Windows Photo Gallery и записью DVD.',
      buildNumber: 'Build 6002: Service Pack 2',
    },
    {
      id: 'business',
      label: 'Business',
      translations: VISTA_EDITION_TRANSLATIONS['business'],
      labelRu: 'Business',
      descriptionRu: 'Редакция для малого бизнеса: Aero Glass, домен Active Directory, удалённый рабочий стол и теневые копии файлов.',
      buildNumber: 'Build 6002: Service Pack 2',
    },
    {
      id: 'enterprise',
      label: 'Enterprise',
      translations: VISTA_EDITION_TRANSLATIONS['enterprise'],
      labelRu: 'Корпоративная',
      descriptionRu: 'Корпоративная редакция с BitLocker, многоязычным интерфейсом и подсистемой для UNIX-приложений. Продавалась только по корпоративным лицензиям.',
      buildNumber: 'Build 6002: Service Pack 2',
    },
    {
      id: 'ultimate',
      label: 'Ultimate',
      translations: VISTA_EDITION_TRANSLATIONS['ultimate'],
      labelRu: 'Максимальная',
      descriptionRu: 'Максимальная редакция Windows Vista: всё из Home Premium и Enterprise плюс Ultimate Extras.',
      buildNumber: 'Build 6002: Service Pack 2',
    },
  ],
  win7: [
    {
      id: 'starter',
      label: 'Starter',
      translations: WIN7_EDITION_TRANSLATIONS['starter'],
      labelRu: 'Начальная',
      descriptionRu: 'Самая урезанная редакция Windows 7: без Aero, только 32-битная версия и ограничение памяти до 2 ГБ. Встречалась главным образом на бюджетных нетбуках.',
      backgroundColor: '#1b58b8',
      buildNumber: 'Build 7601: Service Pack 1',
    },
    {
      id: 'home-basic',
      label: 'Home Basic',
      translations: WIN7_EDITION_TRANSLATIONS['home-basic'],
      labelRu: 'Домашняя базовая',
      descriptionRu: 'Базовая домашняя редакция для отдельных рынков. Интерфейс и мультимедийные возможности ограничены по сравнению с Home Premium.',
      wallpaper: win7Home,
      buildNumber: 'Build 7601: Service Pack 1',
    },
    {
      id: 'home-premium',
      label: 'Home Premium',
      translations: WIN7_EDITION_TRANSLATIONS['home-premium'],
      labelRu: 'Домашняя расширенная',
      descriptionRu: 'Популярная домашняя редакция с Aero Glass, расширенными мультимедийными возможностями и Windows Media Center.',
      wallpaper: win7Home,
      buildNumber: 'Build 7601: Service Pack 1',
    },
    {
      id: 'professional',
      label: 'Professional',
      translations: WIN7_EDITION_TRANSLATIONS['professional'],
      labelRu: 'Профессиональная',
      descriptionRu: 'Редакция для работы: присоединение к домену, EFS и Windows XP Mode для совместимости со старыми приложениями.',
      wallpaper: win7Ultimate,
      buildNumber: 'Build 7601: Service Pack 1',
    },
    {
      id: 'enterprise',
      label: 'Enterprise',
      translations: WIN7_EDITION_TRANSLATIONS['enterprise'],
      labelRu: 'Корпоративная',
      descriptionRu: 'Корпоративная редакция с BitLocker, AppLocker и возможностями централизованного развертывания и лицензирования.',
      wallpaper: win7Ultimate,
      buildNumber: 'Build 7601: Service Pack 1',
    },
    {
      id: 'ultimate',
      label: 'Ultimate',
      translations: WIN7_EDITION_TRANSLATIONS['ultimate'],
      labelRu: 'Максимальная',
      descriptionRu: 'Максимальная розничная редакция, объединяющая домашние и корпоративные возможности Windows 7, включая BitLocker и языковые пакеты.',
      wallpaper: win7Ultimate,
      buildNumber: 'Build 7601: Service Pack 1',
    },
    {
      id: 'embedded-standard-2011',
      label: 'Embedded Standard 2011',
      translations: WIN7_EDITION_TRANSLATIONS['embedded-standard-2011'],
      labelRu: 'Windows Embedded Standard 2011 (Quebec)',
      descriptionRu: 'Модульная редакция на базе Windows 7 для банкоматов, медицинского оборудования, терминалов и специализированных устройств. Внутреннее имя - Quebec.',
      wallpaper: win7Ultimate,
      buildNumber: 'Build 7601: Quebec',
    },
    {
      id: 'embedded-compact-7',
      label: 'Embedded Compact 7',
      translations: WIN7_EDITION_TRANSLATIONS['embedded-compact-7'],
      labelRu: 'Windows Embedded Compact 7 (CE7)',
      descriptionRu: 'Отдельная компактная система семейства Windows Embedded для тонких клиентов и специализированного оборудования, в том числе ARM-устройств.',
      backgroundColor: '#23527c',
      buildNumber: 'Build 7.00.2806',
    },
    {
      id: 'embedded-posready-7',
      label: 'Embedded POSReady 7',
      translations: WIN7_EDITION_TRANSLATIONS['embedded-posready-7'],
      labelRu: 'Windows Embedded POSReady 7',
      descriptionRu: 'Специализированная редакция для POS-терминалов, касс, киосков и сервисного оборудования. Базируется на технологиях Windows 7 Professional SP1.',
      wallpaper: win7Ultimate,
      buildNumber: 'Build 7601: POSReady',
    },
  ],
  win8: [
    {
      id: 'core',
      label: 'Core',
      translations: WIN8_EDITION_TRANSLATIONS['core'],
      labelRu: 'Windows 8',
      descriptionRu: 'Базовая редакция Windows 8 для домашних компьютеров и обычных ноутбуков.',
      buildNumber: 'Build 9200',
    },
    {
      id: 'pro',
      label: 'Pro',
      translations: WIN8_EDITION_TRANSLATIONS['pro'],
      labelRu: 'Windows 8 Профессиональная',
      descriptionRu: 'Расширенная редакция с BitLocker, Hyper-V, присоединением к домену и удаленным рабочим столом.',
      buildNumber: 'Build 9200',
    },
    {
      id: 'enterprise',
      label: 'Enterprise',
      translations: WIN8_EDITION_TRANSLATIONS['enterprise'],
      labelRu: 'Windows 8 Корпоративная',
      descriptionRu: 'Корпоративная редакция с DirectAccess, BranchCache и дополнительными средствами управления.',
      buildNumber: 'Build 9200',
    },
    {
      id: 'rt',
      label: 'RT',
      translations: WIN8_EDITION_TRANSLATIONS['rt'],
      labelRu: 'Windows RT',
      descriptionRu: 'Редакция для ARM-процессоров. Обычные Win32-программы на ней не устанавливались; основной канал приложений - Windows Store.',
      buildNumber: 'Build 9200 (ARM)',
    },
    {
      id: 'n',
      label: 'N',
      translations: WIN8_EDITION_TRANSLATIONS['n'],
      labelRu: 'Windows 8 N',
      descriptionRu: 'Европейская вариация без Windows Media Player и ряда мультимедийных компонентов.',
      buildNumber: 'Build 9200',
    },
    {
      id: 'pro-n',
      label: 'Pro N',
      translations: WIN8_EDITION_TRANSLATIONS['pro-n'],
      labelRu: 'Windows 8 Pro N',
      descriptionRu: 'Профессиональная европейская вариация без Windows Media Player и связанных мультимедийных компонентов.',
      buildNumber: 'Build 9200',
    },
    {
      id: 'enterprise-n',
      label: 'Enterprise N',
      translations: WIN8_EDITION_TRANSLATIONS['enterprise-n'],
      labelRu: 'Windows 8 Enterprise N',
      descriptionRu: 'Корпоративная европейская вариация без Windows Media Player и связанных мультимедийных компонентов.',
      buildNumber: 'Build 9200',
    },
    {
      id: 'single-language',
      label: 'Single Language',
      translations: WIN8_EDITION_TRANSLATIONS['single-language'],
      labelRu: 'Windows 8 Single Language',
      descriptionRu: 'OEM-редакция, рассчитанная на один язык интерфейса и часто предустанавливавшаяся на недорогие ноутбуки.',
      buildNumber: 'Build 9200',
    },
    {
      id: 'with-bing',
      label: 'with Bing',
      translations: WIN8_EDITION_TRANSLATIONS['with-bing'],
      labelRu: 'Windows 8 with Bing',
      descriptionRu: 'OEM-вариация для недорогих устройств с требованиями Microsoft к поиску Bing по умолчанию.',
      buildNumber: 'Build 9200',
    },
    {
      id: 'v81-core',
      label: '8.1',
      translations: WIN8_EDITION_TRANSLATIONS['v81-core'],
      labelRu: 'Windows 8.1',
      descriptionRu: 'Базовая редакция Windows 8.1 - развитие Windows 8 с доработанным интерфейсом и возвратом кнопки Пуск.',
      buildNumber: 'Build 9600',
    },
    {
      id: 'v81-pro',
      label: '8.1 Pro',
      translations: WIN8_EDITION_TRANSLATIONS['v81-pro'],
      labelRu: 'Windows 8.1 Профессиональная',
      descriptionRu: 'Профессиональная редакция Windows 8.1 с доменом, BitLocker, Hyper-V и удаленным рабочим столом.',
      buildNumber: 'Build 9600',
    },
    {
      id: 'v81-enterprise',
      label: '8.1 Enterprise',
      translations: WIN8_EDITION_TRANSLATIONS['v81-enterprise'],
      labelRu: 'Windows 8.1 Корпоративная',
      descriptionRu: 'Корпоративная редакция Windows 8.1 с расширенными средствами управления и сетевыми функциями.',
      buildNumber: 'Build 9600',
    },
    {
      id: 'v81-rt',
      label: 'RT 8.1',
      translations: WIN8_EDITION_TRANSLATIONS['v81-rt'],
      labelRu: 'Windows RT 8.1',
      descriptionRu: 'Обновленная ARM-редакция для устройств семейства Windows RT.',
      buildNumber: 'Build 9600 (ARM)',
    },
    {
      id: 'v81-with-bing',
      label: '8.1 with Bing',
      translations: WIN8_EDITION_TRANSLATIONS['v81-with-bing'],
      labelRu: 'Windows 8.1 with Bing',
      descriptionRu: 'OEM-вариация Windows 8.1 для недорогих устройств с Bing как поиском по умолчанию.',
      buildNumber: 'Build 9600',
    },
  ],
  ubuntu: [
    {
      id: 'gnome',
      label: 'GNOME',
      translations: UBUNTU_EDITION_TRANSLATIONS['gnome'],
      labelRu: 'GNOME',
      descriptionRu: 'Стандартный рабочий стол Ubuntu на оболочке GNOME: верхняя панель, док и оформление Yaru.',
    },
    {
      id: 'xfce',
      label: 'Xfce',
      translations: UBUNTU_EDITION_TRANSLATIONS['xfce'],
      labelRu: 'Xfce',
      descriptionRu: 'Ubuntu с рабочим столом Xfce. Курсоры взяты из набора Xfce; панель и рамки окон пока в общем оформлении Ubuntu.',
    },
  ],
};

export function getEditionsForProfile(profileId: string): OsEdition[] {
  return profileId in OS_EDITIONS ? OS_EDITIONS[profileId as EditionProfileId] : [];
}

export function getSelectedEditionId(profileOrThemeId: string): string {
  if (typeof window === 'undefined') return '';
  try {
    const raw = window.sessionStorage.getItem(EDITION_STORAGE_KEY);
    const map = raw ? (JSON.parse(raw) as Record<string, string>) : {};
    return map[profileOrThemeId] ?? '';
  } catch {
    return '';
  }
}

export function setSelectedEditionId(profileOrThemeId: string, editionId: string): void {
  if (typeof window === 'undefined') return;
  try {
    const raw = window.sessionStorage.getItem(EDITION_STORAGE_KEY);
    const map = raw ? (JSON.parse(raw) as Record<string, string>) : {};
    map[profileOrThemeId] = editionId;
    window.sessionStorage.setItem(EDITION_STORAGE_KEY, JSON.stringify(map));
    window.dispatchEvent(
      new CustomEvent('os-edition-changed', {
        detail: { profileOrThemeId, editionId },
      })
    );
  } catch {
    // Session storage may be unavailable
  }
}

export function getActiveEdition(profileOrThemeId: string): OsEdition | undefined {
  // Windows Server 2003 runs on the Windows XP theme but has no XP editions: it must not inherit Home's wallpaper or label.
  if (profileOrThemeId === 'win-xp' && getActiveBootProfileId() === 'server2003') return undefined;
  const editions = getEditionsForProfile(profileOrThemeId);
  if (!editions.length) return undefined;
  const selectedId = getSelectedEditionId(profileOrThemeId);
  return editions.find((ed) => ed.id === selectedId) ?? editions[0];
}

/**
 * Edition name in the given interface language. Russian falls back to labelRu, other languages to the English label.
 */
export function editionLabel(edition: OsEdition, language: Language | string): string {
  return edition.translations?.[language as Language]?.label ?? (language === 'ru' ? edition.labelRu : edition.label);
}

/**
 * Edition description in the given interface language. Editions without a translation keep the Russian text they always had.
 */
export function editionDescription(edition: OsEdition, language: Language | string): string {
  return edition.translations?.[language as Language]?.description ?? edition.descriptionRu;
}
