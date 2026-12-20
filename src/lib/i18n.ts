export type Language = 'uk' | 'en' | 'pl' | 'de';

export const languageOptions: { code: Language; label: string; name: string }[] = [
  { code: 'uk', label: 'UA', name: 'Українська' },
  { code: 'en', label: 'EN', name: 'English' },
  { code: 'pl', label: 'PL', name: 'Polski' },
  { code: 'de', label: 'DE', name: 'Deutsch' },
];

export type AppCopy = {
  pageTitles: { home: string; planner: string; tasks: string };
  brand: string;
  nav: { home: string; planner: string; tasks: string };
  common: {
    mainNavigation: string;
    language: string;
    openMenu: string;
    closeMenu: string;
    closeMessage: string;
    refresh: string;
    taskAdded: string;
    backHome: string;
    toTasks: string;
  };
  errors: { load: string; add: string; update: string; remove: string; create: string; clear: string };
  home: {
    eyebrow: string;
    titleFirst: string;
    titleSecond: string;
    description: string;
    start: string;
    viewList: string;
    previewKicker: string;
    previewTitle: string;
    previewCount: (completed: number, total: number) => string;
    previewFooter: string;
    sectionKicker: string;
    sectionTitle: string;
    sectionDescription: string;
    steps: { number: string; title: string; text: string }[];
    noteTitle: string;
    noteText: string;
    noteAction: string;
    previewTasks: { title: string; completed: boolean }[];
  };
  planner: {
    kicker: string;
    title: string;
    description: string;
    formKicker: string;
    formTitle: string;
    fieldLabel: string;
    placeholder: string;
    hint: string;
    dateLabel: string;
    dateHint: string;
    add: string;
    adding: string;
    tipKicker: string;
    tipTitle: string;
    tipText: string;
    tipLine: string;
  };
  tasks: {
    kicker: string;
    title: string;
    description: string;
    listKicker: string;
    listTitle: string;
    newTask: string;
    sortLabel: string;
    sortDate: string;
    sortAdded: string;
    overdue: string;
    clearList: string;
    clearTitle: string;
    clearConfirm: (count: number) => string;
    clearYes: string;
    clearNo: string;
    clearing: string;
    listCleared: string;
    loading: string;
    emptyTitle: string;
    emptyText: string;
    emptyAction: string;
    progressLabel: string;
    progressComplete: string;
    progressGood: string;
    progressStart: string;
    progressOf: (total: number) => string;
    progressDetail: (progress: number) => string;
    progressStartDetail: string;
    progressCaption: string;
    calendar: {
      list: string;
      calendar: string;
      previousMonth: string;
      nextMonth: string;
      selectedDay: string;
      dayTasks: (count: number) => string;
      noTasks: string;
      today: string;
    };
    toggleDone: (title: string) => string;
    toggleTodo: (title: string) => string;
    deleteTask: (title: string) => string;
  };
  footer: { title: string; subtitle: string };
};

export const translations: Record<Language, AppCopy> = {
  uk: {
    pageTitles: {
      home: 'Планер завдань — менше хаосу, більше зробленого',
      planner: 'Мій планер — Планер завдань',
      tasks: 'Список завдань — Планер завдань',
    },
    brand: 'Планер завдань',
    nav: { home: 'Головна', planner: 'Мій планер', tasks: 'Список завдань' },
    common: {
      mainNavigation: 'Основна навігація',
      language: 'Мова інтерфейсу',
      openMenu: 'Відкрити меню',
      closeMenu: 'Закрити меню',
      closeMessage: 'Закрити повідомлення',
      refresh: 'Оновити',
      taskAdded: 'Завдання додано до твого плану.',
      backHome: 'На головну',
      toTasks: 'До списку завдань',
    },
    errors: {
      load: 'Не вдалося завантажити список. Спробуй ще раз.',
      add: 'Не вдалося додати завдання. Спробуй ще раз.',
      update: 'Не вдалося оновити завдання. Спробуй ще раз.',
      remove: 'Не вдалося видалити завдання. Спробуй ще раз.',
      create: 'Не вдалося створити завдання.',
      clear: 'Не вдалося очистити список. Спробуй ще раз.',
    },
    home: {
      eyebrow: 'Щоденний планер',
      titleFirst: 'Менше хаосу,',
      titleSecond: 'більше зробленого',
      description: 'Збери справи в одному списку, відмічай виконане й бачи, як просувається твій день.',
      start: 'Почати планування',
      viewList: 'Переглянути список',
      previewKicker: 'Список на сьогодні',
      previewTitle: 'Мої завдання',
      previewCount: (completed, total) => `${completed} із ${total}`,
      previewFooter: 'Один крок за раз',
      sectionKicker: 'Просто почати',
      sectionTitle: 'Як це працює',
      sectionDescription: 'Три маленькі кроки, щоб звільнити голову для важливого.',
      steps: [
        { number: '01', title: 'Додай справу', text: 'Запиши, що хочеш зробити сьогодні.' },
        { number: '02', title: 'Познач виконане', text: 'Постав галочку, коли завершиш.' },
        { number: '03', title: 'Стеж за прогресом', text: 'Лічильник покаже, скільки вже зроблено.' },
      ],
      noteTitle: 'Почни з однієї справи',
      noteText: 'Великі плани стають простішими, коли перший крок уже записаний.',
      noteAction: 'Додати першу справу',
      previewTasks: [
        { title: 'Переглянути конспект', completed: true },
        { title: 'Підготувати презентацію', completed: false },
        { title: 'Спланувати тиждень', completed: false },
      ],
    },
    planner: {
      kicker: '01 / Додавання завдання',
      title: 'Мій планер',
      description: 'Запиши справу, яку хочеш зробити сьогодні.',
      formKicker: 'Новий запис',
      formTitle: 'Нове завдання',
      fieldLabel: 'Назва завдання',
      placeholder: 'Наприклад, підготуватися до семінару',
      hint: 'У демо натисни на поле, щоб підставити приклад.',
      dateLabel: 'Дата',
      dateHint: 'Можна лишити порожнім.',
      add: 'Додати завдання',
      adding: 'Додаємо…',
      tipKicker: 'Маленький старт',
      tipTitle: 'Почни з однієї справи',
      tipText: 'Назви її конкретно — так буде легше почати й зрозуміти, коли завдання виконано.',
      tipLine: 'Один запис — один крок уперед',
    },
    tasks: {
      kicker: '02 / Твої завдання',
      title: 'Список завдань',
      description: 'Познач виконані справи й видаляй ті, що більше не потрібні.',
      listKicker: 'Сьогодні',
      listTitle: 'Мої завдання',
      newTask: 'Нове завдання',
      sortLabel: 'Сортування завдань',
      sortDate: 'За датою',
      sortAdded: 'За порядком додавання',
      overdue: 'Прострочено',
      clearList: 'Очистити список',
      clearTitle: 'Очистити весь список?',
      clearConfirm: (count) => `Буде видалено ${count} ${count === 1 ? 'завдання' : 'завдань'}`,
      clearYes: 'Так',
      clearNo: 'Ні',
      clearing: 'Очищаємо…',
      listCleared: 'Список очищено.',
      loading: 'Збираємо твій план…',
      emptyTitle: 'Список поки порожній',
      emptyText: 'Додай першу справу, щоб почати свій день.',
      emptyAction: 'Додати справу',
      progressLabel: 'Прогрес дня',
      progressComplete: 'Усе виконано',
      progressGood: 'Гарний темп',
      progressStart: 'Час почати',
      progressOf: (total) => `із ${total}`,
      progressDetail: (progress) => `${progress}% плану вже позаду.`,
      progressStartDetail: 'Одна маленька справа — вже рух.',
      progressCaption: 'Виконані завдання оновлюють лічильник.',
      calendar: {
        list: 'Список',
        calendar: 'Календар',
        previousMonth: 'Попередній місяць',
        nextMonth: 'Наступний місяць',
        selectedDay: 'Завдання на день',
        dayTasks: (count) => `${count} ${count === 1 ? 'завдання' : 'завдань'}`,
        noTasks: 'На цей день справ немає.',
        today: 'Сьогодні',
      },
      toggleDone: (title) => `Повернути завдання «${title}»`,
      toggleTodo: (title) => `Позначити «${title}» виконаним`,
      deleteTask: (title) => `Видалити «${title}»`,
    },
    footer: { title: 'Планер завдань', subtitle: 'Для навчання й щоденних справ' },
  },
  en: {
    pageTitles: {
      home: 'Task Planner — less chaos, more done',
      planner: 'My planner — Task Planner',
      tasks: 'Task list — Task Planner',
    },
    brand: 'Task Planner',
    nav: { home: 'Home', planner: 'My planner', tasks: 'Task list' },
    common: {
      mainNavigation: 'Main navigation',
      language: 'Interface language',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
      closeMessage: 'Close message',
      refresh: 'Refresh',
      taskAdded: 'Task added to your plan.',
      backHome: 'Back home',
      toTasks: 'To task list',
    },
    errors: {
      load: 'We could not load the list. Try again.',
      add: 'We could not add the task. Try again.',
      update: 'We could not update the task. Try again.',
      remove: 'We could not delete the task. Try again.',
      create: 'We could not create the task.',
      clear: 'We could not clear the list. Try again.',
    },
    home: {
      eyebrow: 'Daily planner',
      titleFirst: 'Less chaos,',
      titleSecond: 'more done',
      description: 'Keep your tasks in one list, mark them complete, and see your day move forward.',
      start: 'Start planning',
      viewList: 'View task list',
      previewKicker: 'Today’s list',
      previewTitle: 'My tasks',
      previewCount: (completed, total) => `${completed} of ${total}`,
      previewFooter: 'One step at a time',
      sectionKicker: 'Easy to begin',
      sectionTitle: 'How it works',
      sectionDescription: 'Three small steps to clear your head for what matters.',
      steps: [
        { number: '01', title: 'Add a task', text: 'Write down what you want to do today.' },
        { number: '02', title: 'Mark it done', text: 'Check it off when you finish.' },
        { number: '03', title: 'Track progress', text: 'The counter shows how much you have done.' },
      ],
      noteTitle: 'Start with one task',
      noteText: 'Big plans feel simpler when the first step is already written down.',
      noteAction: 'Add your first task',
      previewTasks: [
        { title: 'Review notes', completed: true },
        { title: 'Prepare a presentation', completed: false },
        { title: 'Plan the week', completed: false },
      ],
    },
    planner: {
      kicker: '01 / Add a task',
      title: 'My planner',
      description: 'Write down something you want to do today.',
      formKicker: 'New entry',
      formTitle: 'New task',
      fieldLabel: 'Task name',
      placeholder: 'For example, prepare for the seminar',
      hint: 'In the demo, click the field to add an example.',
      dateLabel: 'Date',
      dateHint: 'You can leave it empty.',
      add: 'Add task',
      adding: 'Adding…',
      tipKicker: 'A small start',
      tipTitle: 'Start with one task',
      tipText: 'Make it specific — it will be easier to begin and know when it is done.',
      tipLine: 'One entry — one step forward',
    },
    tasks: {
      kicker: '02 / Your tasks',
      title: 'Task list',
      description: 'Mark tasks complete and remove the ones you no longer need.',
      listKicker: 'Today',
      listTitle: 'My tasks',
      newTask: 'New task',
      sortLabel: 'Sort tasks',
      sortDate: 'By date',
      sortAdded: 'By order added',
      overdue: 'Overdue',
      clearList: 'Clear list',
      clearTitle: 'Clear the whole list?',
      clearConfirm: (count) => `${count} ${count === 1 ? 'task' : 'tasks'} will be deleted`,
      clearYes: 'Yes',
      clearNo: 'No',
      clearing: 'Clearing…',
      listCleared: 'The list has been cleared.',
      loading: 'Gathering your plan…',
      emptyTitle: 'Your list is empty',
      emptyText: 'Add your first task to start your day.',
      emptyAction: 'Add a task',
      progressLabel: 'Today’s progress',
      progressComplete: 'All done',
      progressGood: 'Great pace',
      progressStart: 'Time to start',
      progressOf: (total) => `of ${total}`,
      progressDetail: (progress) => `${progress}% of your plan is complete.`,
      progressStartDetail: 'One small task is already progress.',
      progressCaption: 'Completed tasks update the counter.',
      calendar: {
        list: 'List',
        calendar: 'Calendar',
        previousMonth: 'Previous month',
        nextMonth: 'Next month',
        selectedDay: 'Tasks for the day',
        dayTasks: (count) => `${count} ${count === 1 ? 'task' : 'tasks'}`,
        noTasks: 'There are no tasks for this day.',
        today: 'Today',
      },
      toggleDone: (title) => `Mark «${title}» as not done`,
      toggleTodo: (title) => `Mark «${title}» as done`,
      deleteTask: (title) => `Delete «${title}»`,
    },
    footer: { title: 'Task Planner', subtitle: 'For learning and everyday tasks' },
  },
  pl: {
    pageTitles: {
      home: 'Planer zadań — mniej chaosu, więcej zrobionego',
      planner: 'Mój planer — Planer zadań',
      tasks: 'Lista zadań — Planer zadań',
    },
    brand: 'Planer zadań',
    nav: { home: 'Start', planner: 'Mój planer', tasks: 'Lista zadań' },
    common: {
      mainNavigation: 'Główna nawigacja',
      language: 'Język interfejsu',
      openMenu: 'Otwórz menu',
      closeMenu: 'Zamknij menu',
      closeMessage: 'Zamknij komunikat',
      refresh: 'Odśwież',
      taskAdded: 'Zadanie dodano do Twojego planu.',
      backHome: 'Na stronę główną',
      toTasks: 'Do listy zadań',
    },
    errors: {
      load: 'Nie udało się wczytać listy. Spróbuj ponownie.',
      add: 'Nie udało się dodać zadania. Spróbuj ponownie.',
      update: 'Nie udało się zaktualizować zadania. Spróbuj ponownie.',
      remove: 'Nie udało się usunąć zadania. Spróbuj ponownie.',
      create: 'Nie udało się utworzyć zadania.',
      clear: 'Nie udało się wyczyścić listy. Spróbuj ponownie.',
    },
    home: {
      eyebrow: 'Dzienny planer',
      titleFirst: 'Mniej chaosu,',
      titleSecond: 'więcej zrobionego',
      description: 'Zbierz zadania na jednej liście, oznaczaj wykonane i obserwuj swój dzień.',
      start: 'Zacznij planować',
      viewList: 'Zobacz listę zadań',
      previewKicker: 'Lista na dziś',
      previewTitle: 'Moje zadania',
      previewCount: (completed, total) => `${completed} z ${total}`,
      previewFooter: 'Krok po kroku',
      sectionKicker: 'Zacznij prosto',
      sectionTitle: 'Jak to działa',
      sectionDescription: 'Trzy małe kroki, aby zrobić miejsce na to, co ważne.',
      steps: [
        { number: '01', title: 'Dodaj zadanie', text: 'Zapisz, co chcesz zrobić dzisiaj.' },
        { number: '02', title: 'Oznacz wykonane', text: 'Zaznacz je po zakończeniu.' },
        { number: '03', title: 'Śledź postęp', text: 'Licznik pokaże, ile już zrobiono.' },
      ],
      noteTitle: 'Zacznij od jednego zadania',
      noteText: 'Duże plany są prostsze, gdy pierwszy krok jest już zapisany.',
      noteAction: 'Dodaj pierwsze zadanie',
      previewTasks: [
        { title: 'Przejrzeć notatki', completed: true },
        { title: 'Przygotować prezentację', completed: false },
        { title: 'Zaplanować tydzień', completed: false },
      ],
    },
    planner: {
      kicker: '01 / Dodawanie zadania',
      title: 'Mój planer',
      description: 'Zapisz zadanie, które chcesz zrobić dzisiaj.',
      formKicker: 'Nowy wpis',
      formTitle: 'Nowe zadanie',
      fieldLabel: 'Nazwa zadania',
      placeholder: 'Na przykład przygotować się do seminarium',
      hint: 'W wersji demo kliknij pole, aby wstawić przykład.',
      dateLabel: 'Data',
      dateHint: 'Można zostawić puste.',
      add: 'Dodaj zadanie',
      adding: 'Dodawanie…',
      tipKicker: 'Mały początek',
      tipTitle: 'Zacznij od jednego zadania',
      tipText: 'Nazwij je konkretnie — łatwiej będzie zacząć i wiedzieć, kiedy jest gotowe.',
      tipLine: 'Jeden wpis — jeden krok naprzód',
    },
    tasks: {
      kicker: '02 / Twoje zadania',
      title: 'Lista zadań',
      description: 'Oznacz wykonane zadania i usuń te, których już nie potrzebujesz.',
      listKicker: 'Dzisiaj',
      listTitle: 'Moje zadania',
      newTask: 'Nowe zadanie',
      sortLabel: 'Sortowanie zadań',
      sortDate: 'Po dacie',
      sortAdded: 'Po kolejności dodawania',
      overdue: 'Przeterminowane',
      clearList: 'Wyczyść listę',
      clearTitle: 'Wyczyść całą listę?',
      clearConfirm: (count) => `Zostanie usuniętych ${count} ${count === 1 ? 'zadanie' : 'zadań'}`,
      clearYes: 'Tak',
      clearNo: 'Nie',
      clearing: 'Czyszczenie…',
      listCleared: 'Lista została wyczyszczona.',
      loading: 'Zbieramy Twój plan…',
      emptyTitle: 'Lista jest pusta',
      emptyText: 'Dodaj pierwsze zadanie, aby rozpocząć dzień.',
      emptyAction: 'Dodaj zadanie',
      progressLabel: 'Postęp dnia',
      progressComplete: 'Wszystko gotowe',
      progressGood: 'Dobry rytm',
      progressStart: 'Czas zacząć',
      progressOf: (total) => `z ${total}`,
      progressDetail: (progress) => `${progress}% planu jest już za Tobą.`,
      progressStartDetail: 'Jedno małe zadanie to już postęp.',
      progressCaption: 'Wykonane zadania aktualizują licznik.',
      calendar: {
        list: 'Lista',
        calendar: 'Kalendarz',
        previousMonth: 'Poprzedni miesiąc',
        nextMonth: 'Następny miesiąc',
        selectedDay: 'Zadania na dzień',
        dayTasks: (count) => `${count} ${count === 1 ? 'zadanie' : 'zadań'}`,
        noTasks: 'Brak zadań na ten dzień.',
        today: 'Dzisiaj',
      },
      toggleDone: (title) => `Oznacz «${title}» jako niewykonane`,
      toggleTodo: (title) => `Oznacz «${title}» jako wykonane`,
      deleteTask: (title) => `Usuń «${title}»`,
    },
    footer: { title: 'Planer zadań', subtitle: 'Do nauki i codziennych spraw' },
  },
  de: {
    pageTitles: {
      home: 'Aufgabenplaner — weniger Chaos, mehr geschafft',
      planner: 'Mein Planer — Aufgabenplaner',
      tasks: 'Aufgabenliste — Aufgabenplaner',
    },
    brand: 'Aufgabenplaner',
    nav: { home: 'Startseite', planner: 'Mein Planer', tasks: 'Aufgabenliste' },
    common: {
      mainNavigation: 'Hauptnavigation',
      language: 'Oberflächensprache',
      openMenu: 'Menü öffnen',
      closeMenu: 'Menü schließen',
      closeMessage: 'Nachricht schließen',
      refresh: 'Aktualisieren',
      taskAdded: 'Die Aufgabe wurde deinem Plan hinzugefügt.',
      backHome: 'Zur Startseite',
      toTasks: 'Zur Aufgabenliste',
    },
    errors: {
      load: 'Die Liste konnte nicht geladen werden. Bitte erneut versuchen.',
      add: 'Die Aufgabe konnte nicht hinzugefügt werden. Bitte erneut versuchen.',
      update: 'Die Aufgabe konnte nicht aktualisiert werden. Bitte erneut versuchen.',
      remove: 'Die Aufgabe konnte nicht gelöscht werden. Bitte erneut versuchen.',
      create: 'Die Aufgabe konnte nicht erstellt werden.',
      clear: 'Die Liste konnte nicht geleert werden. Bitte erneut versuchen.',
    },
    home: {
      eyebrow: 'Tagesplaner',
      titleFirst: 'Weniger Chaos,',
      titleSecond: 'mehr geschafft',
      description: 'Sammle deine Aufgaben an einem Ort, markiere Erledigtes und sieh, wie dein Tag vorankommt.',
      start: 'Planung starten',
      viewList: 'Aufgabenliste ansehen',
      previewKicker: 'Heutige Liste',
      previewTitle: 'Meine Aufgaben',
      previewCount: (completed, total) => `${completed} von ${total}`,
      previewFooter: 'Schritt für Schritt',
      sectionKicker: 'Einfach beginnen',
      sectionTitle: 'So funktioniert es',
      sectionDescription: 'Drei kleine Schritte, damit du den Kopf für Wichtiges frei hast.',
      steps: [
        { number: '01', title: 'Aufgabe hinzufügen', text: 'Schreibe auf, was du heute tun möchtest.' },
        { number: '02', title: 'Als erledigt markieren', text: 'Setze einen Haken, wenn du fertig bist.' },
        { number: '03', title: 'Fortschritt verfolgen', text: 'Der Zähler zeigt, was du geschafft hast.' },
      ],
      noteTitle: 'Beginne mit einer Aufgabe',
      noteText: 'Große Pläne werden einfacher, wenn der erste Schritt bereits notiert ist.',
      noteAction: 'Erste Aufgabe hinzufügen',
      previewTasks: [
        { title: 'Notizen durchsehen', completed: true },
        { title: 'Präsentation vorbereiten', completed: false },
        { title: 'Woche planen', completed: false },
      ],
    },
    planner: {
      kicker: '01 / Aufgabe hinzufügen',
      title: 'Mein Planer',
      description: 'Notiere eine Aufgabe, die du heute erledigen möchtest.',
      formKicker: 'Neuer Eintrag',
      formTitle: 'Neue Aufgabe',
      fieldLabel: 'Aufgabenname',
      placeholder: 'Zum Beispiel für das Seminar vorbereiten',
      hint: 'Klicke im Demo-Modus auf das Feld, um ein Beispiel einzusetzen.',
      dateLabel: 'Datum',
      dateHint: 'Du kannst es leer lassen.',
      add: 'Aufgabe hinzufügen',
      adding: 'Wird hinzugefügt…',
      tipKicker: 'Ein kleiner Anfang',
      tipTitle: 'Beginne mit einer Aufgabe',
      tipText: 'Formuliere sie konkret — so kannst du leichter beginnen und den Abschluss erkennen.',
      tipLine: 'Ein Eintrag — ein Schritt nach vorn',
    },
    tasks: {
      kicker: '02 / Deine Aufgaben',
      title: 'Aufgabenliste',
      description: 'Markiere erledigte Aufgaben und entferne, was du nicht mehr brauchst.',
      listKicker: 'Heute',
      listTitle: 'Meine Aufgaben',
      newTask: 'Neue Aufgabe',
      sortLabel: 'Aufgaben sortieren',
      sortDate: 'Nach Datum',
      sortAdded: 'Nach Reihenfolge',
      overdue: 'Überfällig',
      clearList: 'Liste leeren',
      clearTitle: 'Gesamte Liste leeren?',
      clearConfirm: (count) => `${count} ${count === 1 ? 'Aufgabe' : 'Aufgaben'} werden gelöscht`,
      clearYes: 'Ja',
      clearNo: 'Nein',
      clearing: 'Wird geleert…',
      listCleared: 'Die Liste wurde geleert.',
      loading: 'Dein Plan wird geladen…',
      emptyTitle: 'Deine Liste ist leer',
      emptyText: 'Füge deine erste Aufgabe hinzu, um deinen Tag zu starten.',
      emptyAction: 'Aufgabe hinzufügen',
      progressLabel: 'Tagesfortschritt',
      progressComplete: 'Alles erledigt',
      progressGood: 'Gutes Tempo',
      progressStart: 'Zeit zu beginnen',
      progressOf: (total) => `von ${total}`,
      progressDetail: (progress) => `${progress}% deines Plans sind geschafft.`,
      progressStartDetail: 'Eine kleine Aufgabe ist bereits Fortschritt.',
      progressCaption: 'Erledigte Aufgaben aktualisieren den Zähler.',
      calendar: {
        list: 'Liste',
        calendar: 'Kalender',
        previousMonth: 'Vorheriger Monat',
        nextMonth: 'Nächster Monat',
        selectedDay: 'Aufgaben für den Tag',
        dayTasks: (count) => `${count} ${count === 1 ? 'Aufgabe' : 'Aufgaben'}`,
        noTasks: 'Für diesen Tag gibt es keine Aufgaben.',
        today: 'Heute',
      },
      toggleDone: (title) => `«${title}» wieder öffnen`,
      toggleTodo: (title) => `«${title}» als erledigt markieren`,
      deleteTask: (title) => `«${title}» löschen`,
    },
    footer: { title: 'Aufgabenplaner', subtitle: 'Für Lernen und tägliche Aufgaben' },
  },
};

export function getStoredLanguage(): Language {
  const storedLanguage = window.localStorage.getItem('task-planner-language');
  return languageOptions.some((option) => option.code === storedLanguage)
    ? (storedLanguage as Language)
    : 'uk';
}
