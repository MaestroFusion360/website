import type { AssetPath } from '$app/types';
import type { Locale } from '../../lang';

type ProjectTranslation = {
  title: string;
  description: string;
  features: readonly string[];
};

export type Project = Record<Locale, ProjectTranslation> & {
  link: `https://github.com/MaestroFusion360/${string}`;
  image?: { src: AssetPath; alt: Record<Locale, string>; fit?: 'contain' };
  youtubeId?: string;
  video?: { src: string; poster: string | { asset: AssetPath } };
  marketplaceLink?: `https://marketplace.visualstudio.com/items?itemName=${string}`;
};

// Curated from the linked repositories. Cards and SEO use the same catalog.
export const projects = [
  {
    link: 'https://github.com/MaestroFusion360/minicad-site',
    video: {
      src: 'https://maestrofusion360.github.io/minicad-site/assets/videos/minicad.mp4',
      poster: { asset: 'assets/minicad.png' }
    },
    en: {
      title: 'MiniCAD',
      description: 'A CAD/CAM application for DXF drafting, 3D solid editing and CNC programming.',
      features: [
        '2D DXF drafting with dimensions, hatches and layers',
        'STEP and STL import, solid modeling and 2D projections',
        'Milling and turning toolpaths with NC export from the desktop app or CLI'
      ]
    },
    ru: {
      title: 'MiniCAD',
      description:
        'CAD/CAM-приложение для черчения в DXF, твердотельного 3D-моделирования и программирования станков с ЧПУ.',
      features: [
        '2D-чертежи DXF с размерами, штриховками и слоями',
        'Импорт STEP и STL, моделирование твёрдых тел и построение 2D-проекций',
        'Траектории фрезерной и токарной обработки с экспортом УП из приложения или командной строки'
      ]
    }
  },
  {
    link: 'https://github.com/MaestroFusion360/easy_gcode_plot',
    video: {
      src: 'https://maestrofusion360.github.io/easy_gcode_plot/assets-optimized/easy_gcode_plot.mp4?v=2.7.0-demo2',
      poster:
        'https://maestrofusion360.github.io/easy_gcode_plot/assets-optimized/easy_gcode_plot-poster.webp?v=2.7.0-demo2'
    },
    en: {
      title: 'Easy G-Code Plot',
      description:
        'A desktop G-code editor, analyzer and toolpath visualizer for milling and turning.',
      features: [
        'FANUC, SINUMERIK and HEIDENHAIN input',
        '3D toolpaths and machining playback',
        'Stock removal simulation and NC/DXF export'
      ]
    },
    ru: {
      title: 'Easy G-Code Plot',
      description:
        'Настольный редактор и анализатор G-кода с визуализацией фрезерной и токарной обработки.',
      features: [
        'Программы FANUC, SINUMERIK и HEIDENHAIN',
        '3D-траектории и воспроизведение обработки',
        'Симуляция съёма материала и экспорт NC/DXF'
      ]
    }
  },
  {
    link: 'https://github.com/MaestroFusion360/cadcam-vscode',
    marketplaceLink:
      'https://marketplace.visualstudio.com/items?itemName=MaestroFusion360.cadcam-vscode',
    image: {
      src: 'assets/cadcam-vscode.svg',
      alt: { en: 'CAD/CAM Tools logo', ru: 'Логотип CAD/CAM Tools' },
      fit: 'contain'
    },
    en: {
      title: 'CAD/CAM Tools for VS Code',
      description:
        'A VS Code extension that runs CAD/CAM workflows through local MiniCAD and Easy G-Code Plot installations.',
      features: [
        'DXF drawing and STEP/STL model workflows',
        'Toolpath generation, NC postprocessing and G-code analysis',
        'Built-in presets, custom workflows and run history'
      ]
    },
    ru: {
      title: 'CAD/CAM Tools for VS Code',
      description:
        'Расширение VS Code для работы с CAD/CAM через локально установленные MiniCAD и Easy G-Code Plot.',
      features: [
        'Работа с чертежами DXF и моделями STEP/STL',
        'Расчёт траекторий, постобработка УП и анализ G-кода',
        'Готовые и пользовательские сценарии, история запусков'
      ]
    }
  },
  {
    link: 'https://github.com/MaestroFusion360/dxf-viewer',
    image: {
      src: 'assets/dxf-viewer.svg',
      alt: { en: 'DXF Viewer logo', ru: 'Логотип DXF Viewer' },
      fit: 'contain'
    },
    en: {
      title: 'DXF Viewer',
      description: 'A browser-based viewer for DXF drawings built with Svelte and Three.js.',
      features: [
        'Open local drawings without uploading them',
        'View lines, polylines, circles, arcs, splines and points',
        'Fit drawing to view, toggle the grid and inspect drawing bounds'
      ]
    },
    ru: {
      title: 'DXF Viewer',
      description: 'Просмотр чертежей DXF в браузере на Svelte и Three.js.',
      features: [
        'Открытие локальных чертежей без отправки на сервер',
        'Отображение линий, полилиний, окружностей, дуг, сплайнов и точек',
        'Вписывание в область просмотра, переключение сетки и отображение границ чертежа'
      ]
    }
  },
  {
    link: 'https://github.com/MaestroFusion360/SmartPost',
    youtubeId: 'IRA7O7wwCWM',
    en: {
      title: 'SmartPost',
      description:
        'A Fusion 360 add-in providing an alternative post-processing workflow through the XML pipeline.',
      features: [
        'G-code generation with standard .cps postprocessors',
        'Multi-tool output for Fusion 360 Personal',
        'Drilling cycles supported by the selected postprocessor'
      ]
    },
    ru: {
      title: 'SmartPost',
      description: 'Надстройка Fusion 360 с альтернативным процессом постобработки через XML.',
      features: [
        'Генерация G-кода стандартными постпроцессорами .cps',
        'Вывод нескольких инструментов в Fusion 360 Personal',
        'Циклы сверления с поддержкой выбранного постпроцессора'
      ]
    }
  },
  {
    link: 'https://github.com/MaestroFusion360/svelte-comp',
    image: {
      src: 'assets/svelt-comp.png',
      alt: { en: 'Overview of the svelte-comp library', ru: 'Обзор библиотеки svelte-comp' }
    },
    en: {
      title: 'svelte-comp',
      description:
        'A modular Svelte 5 component library with Tailwind CSS and shared design tokens.',
      features: [
        'Svelte 5 runes and snippets',
        'CSS variables for themes and design tokens',
        'TypeScript, Storybook and unit tests'
      ]
    },
    ru: {
      title: 'svelte-comp',
      description:
        'Модульная библиотека компонентов Svelte 5 с Tailwind CSS и общими дизайн-токенами.',
      features: [
        'Runes и snippets в Svelte 5',
        'CSS-переменные для тем и дизайн-токенов',
        'TypeScript, Storybook и модульные тесты'
      ]
    }
  },
  {
    link: 'https://github.com/MaestroFusion360/task_planning',
    image: {
      src: 'assets/task_planning.png',
      alt: { en: 'Gantt chart in Planning', ru: 'Диаграмма Ганта в Planning' }
    },
    en: {
      title: 'Planning',
      description: 'A desktop application for visual production task planning and scheduling.',
      features: [
        'Production schedule and Gantt chart',
        'SQLite projects with nomenclature, machines and tasks',
        'English/Russian interface and light/dark themes'
      ]
    },
    ru: {
      title: 'Planning',
      description: 'Настольное приложение для наглядного планирования производственных задач.',
      features: [
        'Производственное расписание и диаграмма Ганта',
        'Проекты SQLite: номенклатура, станки и задачи',
        'Русский и английский интерфейс, светлая и тёмная темы'
      ]
    }
  },
  {
    link: 'https://github.com/MaestroFusion360/calc-cnc-pwa',
    image: {
      src: 'assets/cnc-calc-pwa.png',
      alt: { en: 'CNC Calc milling calculator', ru: 'Расчёт режимов фрезерования в CNC Calc' }
    },
    en: {
      title: 'CNC Calc',
      description:
        'A mobile PWA calculator for machining parameters, vacuum workholding and geometry, available offline after the first load.',
      features: [
        'Milling, turning and drilling calculations',
        'Vacuum clamping, roughness and 2D/3D geometry',
        'Metric/imperial units and editable material presets'
      ]
    },
    ru: {
      title: 'CNC Calc',
      description:
        'Мобильный PWA-калькулятор режимов резания, вакуумного крепления и геометрии с офлайн-работой после первой загрузки.',
      features: [
        'Расчёты фрезерования, точения и сверления',
        'Вакуумное крепление, шероховатость и геометрия 2D/3D',
        'Метрические и дюймовые единицы, редактируемые материалы'
      ]
    }
  },
  {
    link: 'https://github.com/MaestroFusion360/DrillCalc',
    image: {
      src: 'assets/drillcalc.svg',
      alt: { en: 'DrillCalc icon', ru: 'Иконка DrillCalc' },
      fit: 'contain'
    },
    en: {
      title: 'DrillCalc',
      description: 'A calculator for hole coordinates in CNC drilling programs.',
      features: [
        'Circular and rectangular hole patterns with a visual preview',
        'Export G81, G82 or G83 drilling cycles or XY coordinates',
        'Editable G-code templates with a preview before download'
      ]
    },
    ru: {
      title: 'DrillCalc',
      description: 'Калькулятор координат отверстий для программ сверления на станках с ЧПУ.',
      features: [
        'Круговые и прямоугольные массивы отверстий с предпросмотром',
        'Экспорт циклов сверления G81, G82 и G83 или координат XY',
        'Редактируемые шаблоны G-кода с предпросмотром перед скачиванием'
      ]
    }
  },
  {
    link: 'https://github.com/MaestroFusion360/mini-tools',
    image: {
      src: 'assets/mini-tools.png',
      alt: { en: 'mini-tools dashboard', ru: 'Главный экран mini-tools' }
    },
    en: {
      title: 'mini-tools',
      description: 'A lightweight collection of everyday utilities with offline-first features.',
      features: [
        'Tasks, notes, timers and calendar',
        'Calculators, unit conversion and text tools',
        'Image editing, local media playback and QR generation'
      ]
    },
    ru: {
      title: 'mini-tools',
      description: 'Лёгкий набор повседневных утилит с функциями для работы офлайн.',
      features: [
        'Задачи, заметки, таймеры и календарь',
        'Калькуляторы, конвертер единиц и работа с текстом',
        'Редактор изображений, локальный медиаплеер и QR-коды'
      ]
    }
  },
  {
    link: 'https://github.com/MaestroFusion360/FusionScriptConsole',
    image: {
      src: 'assets/fusionscriptconsole.png',
      alt: {
        en: 'Python editor in Fusion Script Console',
        ru: 'Редактор Python в Fusion Script Console'
      }
    },
    en: {
      title: 'Fusion Script Console',
      description:
        'A Fusion 360 add-in combining a local Python HTTP API with a Svelte interface for running scripts.',
      features: [
        'Script editor, output and live server status',
        'Named local script storage and single-file export',
        'Local API with token-based access protection'
      ]
    },
    ru: {
      title: 'Fusion Script Console',
      description:
        'Надстройка Fusion 360 с локальным HTTP API на Python и интерфейсом Svelte для запуска скриптов.',
      features: [
        'Редактор скриптов, вывод и статус сервера',
        'Локальное хранение скриптов с именами и экспортом в файл',
        'Локальный API с доступом по токену'
      ]
    }
  },
  {
    link: 'https://github.com/MaestroFusion360/BackupProject',
    image: {
      src: 'assets/fusion_icon.svg',
      alt: { en: 'Fusion 360 logo', ru: 'Логотип Fusion 360' },
      fit: 'contain'
    },
    en: {
      title: 'BackupProject',
      description: 'A Fusion 360 add-in that backs up the active project to a local folder.',
      features: [
        'Export Fusion designs and assemblies as F3D and F3Z',
        'Preserve the project folder structure',
        'Track export progress and cancel if needed'
      ]
    },
    ru: {
      title: 'BackupProject',
      description:
        'Надстройка Fusion 360 для резервного копирования активного проекта в локальную папку.',
      features: [
        'Экспорт моделей и сборок Fusion в F3D и F3Z',
        'Сохранение структуры папок проекта',
        'Отображение хода экспорта и возможность отмены'
      ]
    }
  }
] as const satisfies readonly Project[];
