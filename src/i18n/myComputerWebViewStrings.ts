import type { Language } from './translations';

/**
 * Windows 2000 My Computer "web view" pane: the per-item description text shown under the
 * selected item's name, and the "See also" links section below it. Reference:
 * eat/screens/oc/win2000/02-desktop-my-computer-getting-started.png (banner/body layout).
 * Every key has all nine interface languages; the lookup falls back to English.
 */
const MY_COMPUTER_WEBVIEW_STRINGS = {
  rootDescription: {
    en: 'Displays the drives, folders and files on your computer. You can use this folder to gain access to the drives, folders and files that are available on your computer.',
    ru: 'Отображает диски, папки и файлы вашего компьютера. С помощью этой папки можно получить доступ к дискам, папкам и файлам компьютера.',
    fr: "Affiche les lecteurs, dossiers et fichiers de votre ordinateur. Ce dossier permet d'accéder aux lecteurs, dossiers et fichiers disponibles sur votre ordinateur.",
    es: 'Muestra las unidades, carpetas y archivos de su equipo. Puede usar esta carpeta para acceder a las unidades, carpetas y archivos disponibles en su equipo.',
    zh: '显示计算机上的驱动器、文件夹和文件。可以使用此文件夹访问计算机上的驱动器、文件夹和文件。',
    ja: 'コンピューターのドライブ、フォルダー、ファイルを表示します。このフォルダーからコンピューター上のドライブ、フォルダー、ファイルにアクセスできます。',
    ko: '컴퓨터의 드라이브, 폴더 및 파일을 표시합니다. 이 폴더를 사용하여 컴퓨터에서 사용할 수 있는 드라이브, 폴더 및 파일에 액세스할 수 있습니다.',
    be: 'Паказвае дыскі, папкі і файлы вашага камп\'ютара. З дапамогай гэтай папкі можна атрымаць доступ да дыскаў, папак і файлаў камп\'ютара.',
    kk: 'Компьютердегі дискілерді, қалталарды және файлдарды көрсетеді. Бұл қалта арқылы компьютердегі қолжетімді дискілерге, қалталарға және файлдарға кіруге болады.',
  },
  floppyDescription: {
    en: "Represents your computer's floppy disk drive.",
    ru: 'Дисковод для гибких дисков вашего компьютера.',
    fr: 'Représente le lecteur de disquette de votre ordinateur.',
    es: 'Representa la unidad de disquete de su equipo.',
    zh: '表示计算机的软盘驱动器。',
    ja: 'コンピューターのフロッピー ディスク ドライブを表します。',
    ko: '컴퓨터의 플로피 디스크 드라이브를 나타냅니다.',
    be: 'Дыскавод для гнуткіх дыскаў вашага камп\'ютара.',
    kk: 'Компьютердің икемді диск жетегін білдіреді.',
  },
  localDiskDescription: {
    en: 'Represents a hard disk drive installed in or connected to your computer.',
    ru: 'Жёсткий диск, установленный в компьютере или подключённый к нему.',
    fr: 'Représente un disque dur installé dans votre ordinateur ou connecté à celui-ci.',
    es: 'Representa una unidad de disco duro instalada en su equipo o conectada a él.',
    zh: '表示安装在计算机中或连接到计算机的硬盘驱动器。',
    ja: 'コンピューターに内蔵または接続されているハード ディスク ドライブを表します。',
    ko: '컴퓨터에 설치되었거나 연결된 하드 디스크 드라이브를 나타냅니다.',
    be: 'Жорсткі дыск, усталяваны ў камп\'ютары альбо падлучаны да яго.',
    kk: 'Компьютерге орнатылған немесе қосылған қатты диск жетегін білдіреді.',
  },
  cdDescription: {
    en: "Represents your computer's CD-ROM drive.",
    ru: 'Дисковод компакт-дисков вашего компьютера.',
    fr: 'Représente le lecteur de CD-ROM de votre ordinateur.',
    es: 'Representa la unidad de CD-ROM de su equipo.',
    zh: '表示计算机的光盘驱动器。',
    ja: 'コンピューターの CD-ROM ドライブを表します。',
    ko: '컴퓨터의 CD-ROM 드라이브를 나타냅니다.',
    be: 'Дыскавод кампакт-дыскаў вашага камп\'ютара.',
    kk: 'Компьютердің CD-ROM жетегін білдіреді.',
  },
  controlPanelDescription: {
    en: 'Contains tools you can use to change the way Windows looks and behaves.',
    ru: 'Содержит средства для настройки внешнего вида и работы Windows.',
    fr: "Contient les outils permettant de modifier l'apparence et le comportement de Windows.",
    es: 'Contiene herramientas que puede usar para cambiar el aspecto y el comportamiento de Windows.',
    zh: '包含可用于更改 Windows 外观和运行方式的工具。',
    ja: 'Windows の外観や動作を変更するためのツールが含まれています。',
    ko: 'Windows의 모양과 작동 방식을 변경하는 데 사용할 수 있는 도구가 들어 있습니다.',
    be: 'Змяшчае сродкі для настройкі вонкавага выгляду і працы Windows.',
    kk: 'Windows сыртқы түрі мен әрекетін өзгерту құралдары бар.',
  },
  printersDescription: {
    en: 'Shows the printers installed on your computer and provides tools for adding new ones.',
    ru: 'Показывает установленные на компьютере принтеры и предлагает средства для установки новых.',
    fr: 'Affiche les imprimantes installées sur votre ordinateur et propose des outils pour en ajouter.',
    es: 'Muestra las impresoras instaladas en su equipo y ofrece herramientas para agregar otras nuevas.',
    zh: '显示计算机上安装的打印机,并提供添加新打印机的工具。',
    ja: 'コンピューターにインストールされているプリンターを表示し、新しいプリンターを追加するツールを提供します。',
    ko: '컴퓨터에 설치된 프린터를 표시하고 새 프린터를 추가하는 도구를 제공합니다.',
    be: 'Паказвае ўсталяваныя на камп\'ютары прынтэры і прапануе сродкі для ўстаноўкі новых.',
    kk: 'Компьютерге орнатылған принтерлерді көрсетеді және жаңаларын қосу құралдарын береді.',
  },
  scheduledTasksDescription: {
    en: 'Lets you schedule programs or maintenance tasks to run automatically at times you choose.',
    ru: 'Позволяет планировать автоматический запуск программ и заданий по обслуживанию в выбранное время.',
    fr: "Permet de planifier l'exécution automatique de programmes ou de tâches de maintenance aux heures de votre choix.",
    es: 'Permite programar programas o tareas de mantenimiento para que se ejecuten automáticamente en los momentos que elija.',
    zh: '可让您安排程序或维护任务在您选择的时间自动运行。',
    ja: '選択した時刻にプログラムやメンテナンス タスクを自動的に実行するようスケジュールできます。',
    ko: '선택한 시간에 프로그램이나 유지 관리 작업이 자동으로 실행되도록 예약할 수 있습니다.',
    be: 'Дазваляе планаваць аўтаматычны запуск праграм і заданняў па абслугоўванні ў абраны час.',
    kk: 'Таңдаған уақытта бағдарламалар мен қызмет көрсету тапсырмаларын автоматты түрде орындауды жоспарлауға мүмкіндік береді.',
  },
  webFoldersDescription: {
    en: 'Provides access to documents and files published on a web server.',
    ru: 'Предоставляет доступ к документам и файлам, опубликованным на веб-сервере.',
    fr: "Donne accès aux documents et fichiers publiés sur un serveur web.",
    es: 'Proporciona acceso a documentos y archivos publicados en un servidor web.',
    zh: '提供对发布在 Web 服务器上的文档和文件的访问。',
    ja: 'Web サーバーに公開されている文書やファイルへのアクセスを提供します。',
    ko: '웹 서버에 게시된 문서와 파일에 액세스할 수 있습니다.',
    be: 'Прадастаўляе доступ да дакументаў і файлаў, апублікаваных на вэб-серверы.',
    kk: 'Веб-серверде жарияланған құжаттар мен файлдарға қолжетімділік береді.',
  },
  dialupDescription: {
    en: 'Connects your computer to other computers and networks by using a modem.',
    ru: 'Подключает ваш компьютер к другим компьютерам и сетям с помощью модема.',
    fr: 'Connecte votre ordinateur à d\'autres ordinateurs et réseaux à l\'aide d\'un modem.',
    es: 'Conecta su equipo a otros equipos y redes mediante un módem.',
    zh: '通过调制解调器将您的计算机连接到其他计算机和网络。',
    ja: 'モデムを使用して、コンピューターを他のコンピューターやネットワークに接続します。',
    ko: '모뎀을 사용하여 컴퓨터를 다른 컴퓨터 및 네트워크에 연결합니다.',
    be: 'Падключае ваш камп\'ютар да іншых камп\'ютараў і сетак з дапамогай мадэма.',
    kk: 'Модем арқылы компьютерді басқа компьютерлер мен желілерге қосады.',
  },
  seeAlsoHeading: {
    en: 'See also:',
    ru: 'См. также:',
    fr: 'Voir aussi :',
    es: 'Vea también:',
    zh: '另请参阅:',
    ja: '関連項目:',
    ko: '참고 항목:',
    be: 'Гл. таксама:',
    kk: 'Қосымша қараңыз:',
  },
  myDocumentsLink: {
    en: 'My Documents',
    ru: 'Мои документы',
    fr: 'Mes documents',
    es: 'Mis documentos',
    zh: '我的文档',
    ja: 'マイ ドキュメント',
    ko: '내 문서',
    be: 'Мае дакументы',
    kk: 'Менің құжаттарым',
  },
} satisfies Record<string, Partial<Record<Language, string>>>;

export type MyComputerWebViewKey = keyof typeof MY_COMPUTER_WEBVIEW_STRINGS;

export function myComputerWebViewText(language: Language, key: MyComputerWebViewKey): string {
  const entry = MY_COMPUTER_WEBVIEW_STRINGS[key];
  return entry[language] ?? entry.en ?? '';
}
