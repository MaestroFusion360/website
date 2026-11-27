import type { AssetPath } from '$app/types';
import type { Locale } from '../../lang';

type ProjectTranslation = {
  title: string;
  description: string;
  features: readonly string[];
};

export type Project = Record<Locale, ProjectTranslation> & {
  link: `https://github.com/MaestroFusion360/${string}`;
  image?: { src: AssetPath; alt: Record<Locale, string> };
  youtubeId?: string;
  video?: { src: string; poster: string };
};

// Curated from the linked repositories. Cards and SEO use the same catalog.
export const projects = [
  {
    link: 'https://github.com/MaestroFusion360/minicad',
    image: {
      src: 'assets/minicad.png',
      alt: { en: 'MiniCAD main workspace', ru: 'Основное рабочее окно MiniCAD' }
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
  }
] as const satisfies readonly Project[];
