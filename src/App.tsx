import { FormEvent, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  ClipboardCheck,
  ListTodo,
  Menu,
  Plus,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import { clearTasks, createTask, deleteTask, fetchTasks, Task, updateTask } from '@/lib/tasks';
import { DueDates, loadDueDates, persistDueDates } from '@/lib/dueDates';
import { AppCopy, getStoredLanguage, languageOptions, Language, translations } from '@/lib/i18n';

type Page = 'home' | 'planner' | 'tasks';
type ActionState = 'idle' | 'loading';
type CalendarView = 'list' | 'calendar';
type SortMode = 'date' | 'added';

const localeByLanguage: Record<Language, string> = {
  uk: 'uk-UA',
  en: 'en-US',
  pl: 'pl-PL',
  de: 'de-DE',
};

const dateKey = (date: Date): string => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

const dateFromKey = (key: string): Date => {
  const [year, month, day] = key.split('-').map(Number);
  return new Date(year, month - 1, day);
};

const taskDateKey = (task: Task): string => dateKey(new Date(task.created_at));

const formatDueDate = (key: string, locale: string): string => {
  const date = dateFromKey(key);
  const options: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'short' };

  if (date.getFullYear() !== new Date().getFullYear()) {
    options.year = 'numeric';
  }

  return new Intl.DateTimeFormat(locale, options).format(date);
};

const pageFromHash = (): Page => {
  if (window.location.hash === '#planner') return 'planner';
  if (window.location.hash === '#tasks') return 'tasks';
  return 'home';
};

function App() {
  const [page, setPage] = useState<Page>(pageFromHash);
  const [language, setLanguage] = useState<Language>(getStoredLanguage);
  const [menuOpen, setMenuOpen] = useState(false);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [actionState, setActionState] = useState<ActionState>('idle');
  const [activeTaskId, setActiveTaskId] = useState('');
  const [confirmation, setConfirmation] = useState('');
  const [dueDates, setDueDates] = useState<DueDates>(() => loadDueDates());
  const [newTaskDate, setNewTaskDate] = useState('');
  const [showClearDialog, setShowClearDialog] = useState(false);
  const [isClearing, setIsClearing] = useState(false);
  const copy = translations[language];

  const loadTasks = useCallback(async () => {
    setIsLoading(true);
    setErrorMessage('');

    try {
      const nextTasks = await fetchTasks();
      setTasks(nextTasks);
    } catch {
      setErrorMessage(copy.errors.load);
    } finally {
      setIsLoading(false);
    }
  }, [copy.errors.load]);

  useEffect(() => {
    const handleHashChange = () => {
      setPage(pageFromHash());
      setMenuOpen(false);
    };

    window.addEventListener('hashchange', handleHashChange);
    void loadTasks();

    return () => window.removeEventListener('hashchange', handleHashChange);
  }, [loadTasks]);

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = copy.pageTitles[page];
  }, [copy.pageTitles, language, page]);

  useEffect(() => {
    if (!showClearDialog) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setShowClearDialog(false);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [showClearDialog]);

  const completedCount = useMemo(
    () => tasks.filter((task) => task.completed).length,
    [tasks],
  );
  const progress = tasks.length ? Math.round((completedCount / tasks.length) * 100) : 0;

  const navigate = (nextPage: Page) => {
    window.location.hash = nextPage === 'home' ? '' : nextPage;
    setMenuOpen(false);
  };

  const handleLanguageChange = (nextLanguage: Language) => {
    setLanguage(nextLanguage);
    window.localStorage.setItem('task-planner-language', nextLanguage);
  };

  const handleAddTask = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const title = newTaskTitle.trim();

    if (!title || actionState === 'loading') return;

    setActionState('loading');
    setErrorMessage('');
    setConfirmation('');

    try {
      const task = await createTask(title);
      setTasks((currentTasks) => [...currentTasks, task]);

      if (newTaskDate) {
        setDueDates((currentDueDates) => {
          const nextDueDates = { ...currentDueDates, [task.id]: newTaskDate };
          persistDueDates(nextDueDates);
          return nextDueDates;
        });
      }

      setNewTaskTitle('');
      setNewTaskDate('');
      setConfirmation(copy.common.taskAdded);
    } catch {
      setErrorMessage(copy.errors.add);
    } finally {
      setActionState('idle');
    }
  };

  const handleToggleTask = async (task: Task) => {
    if (activeTaskId) return;

    setActiveTaskId(task.id);
    setErrorMessage('');

    try {
      const updatedTask = await updateTask(task.id, !task.completed);
      setTasks((currentTasks) =>
        currentTasks.map((currentTask) =>
          currentTask.id === updatedTask.id ? updatedTask : currentTask,
        ),
      );
    } catch {
      setErrorMessage(copy.errors.update);
    } finally {
      setActiveTaskId('');
    }
  };

  const handleDeleteTask = async (taskId: string) => {
    if (activeTaskId) return;

    setActiveTaskId(taskId);
    setErrorMessage('');

    try {
      await deleteTask(taskId);
      setTasks((currentTasks) => currentTasks.filter((task) => task.id !== taskId));
      setDueDates((currentDueDates) => {
        if (!(taskId in currentDueDates)) return currentDueDates;

        const nextDueDates = { ...currentDueDates };
        delete nextDueDates[taskId];
        persistDueDates(nextDueDates);
        return nextDueDates;
      });
    } catch {
      setErrorMessage(copy.errors.remove);
    } finally {
      setActiveTaskId('');
    }
  };

  const handleClearTasks = async () => {
    if (!tasks.length || isClearing) return;

    setIsClearing(true);
    setErrorMessage('');

    try {
      const clearedIds = tasks.map((task) => task.id);
      await clearTasks(clearedIds);
      setTasks([]);
      setDueDates((currentDueDates) => {
        const nextDueDates = { ...currentDueDates };
        for (const clearedId of clearedIds) {
          delete nextDueDates[clearedId];
        }
        persistDueDates(nextDueDates);
        return nextDueDates;
      });
      setShowClearDialog(false);
      setConfirmation(copy.tasks.listCleared);
    } catch {
      setErrorMessage(copy.errors.clear);
    } finally {
      setIsClearing(false);
    }
  };

  return (
    <div className="app-backdrop">
      <div className="app-frame">
        <Header
          page={page}
          language={language}
          copy={copy}
          menuOpen={menuOpen}
          onNavigate={navigate}
          onLanguageChange={handleLanguageChange}
          onToggleMenu={() => setMenuOpen((open) => !open)}
        />

        {errorMessage && (
          <div className="alert alert-error" role="alert">
            <span>{errorMessage}</span>
            <button className="alert-action" type="button" onClick={() => void loadTasks()}>
              <RotateCcw size={15} />
              {copy.common.refresh}
            </button>
          </div>
        )}

        {confirmation && (
          <div className="alert alert-success" role="status">
            <CheckCircle2 size={17} />
            <span>{confirmation}</span>
            <button className="alert-close" type="button" aria-label={copy.common.closeMessage} onClick={() => setConfirmation('')}>
              <X size={16} />
            </button>
          </div>
        )}

        {showClearDialog && (
          <div
            className="modal-backdrop"
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) setShowClearDialog(false);
            }}
          >
            <div className="modal-card" role="dialog" aria-modal="true" aria-labelledby="clear-dialog-title">
              <h2 id="clear-dialog-title">{copy.tasks.clearTitle}</h2>
              <p>{copy.tasks.clearConfirm(tasks.length)}</p>
              <div className="modal-actions">
                <button className="button modal-button-cancel" type="button" onClick={() => setShowClearDialog(false)} disabled={isClearing} autoFocus>
                  {copy.tasks.clearNo}
                </button>
                <button className="button modal-button-danger" type="button" onClick={() => void handleClearTasks()} disabled={isClearing}>
                  {isClearing ? copy.tasks.clearing : copy.tasks.clearYes}
                </button>
              </div>
            </div>
          </div>
        )}

        <main key={page} className="page-enter">
          {page === 'home' && <HomePage onNavigate={navigate} tasks={tasks} completedCount={completedCount} copy={copy} />}
          {page === 'planner' && (
            <PlannerPage
              value={newTaskTitle}
              dateValue={newTaskDate}
              actionState={actionState}
              onChange={setNewTaskTitle}
              onDateChange={setNewTaskDate}
              onSubmit={handleAddTask}
              onNavigate={navigate}
              copy={copy}
            />
          )}
          {page === 'tasks' && (
            <TasksPage
              tasks={tasks}
              dueDates={dueDates}
              completedCount={completedCount}
              progress={progress}
              isLoading={isLoading}
              activeTaskId={activeTaskId}
              onToggle={handleToggleTask}
              onDelete={handleDeleteTask}
              onClearRequest={() => setShowClearDialog(true)}
              onNavigate={navigate}
              copy={copy}
              language={language}
            />
          )}
        </main>

        <Footer copy={copy} />
      </div>
    </div>
  );
}

type HeaderProps = {
  page: Page;
  language: Language;
  copy: AppCopy;
  menuOpen: boolean;
  onNavigate: (page: Page) => void;
  onLanguageChange: (language: Language) => void;
  onToggleMenu: () => void;
};

function Header({ page, language, copy, menuOpen, onNavigate, onLanguageChange, onToggleMenu }: HeaderProps) {
  const [langOpen, setLangOpen] = useState(false);
  const langRef = useRef<HTMLDivElement>(null);
  const langTriggerRef = useRef<HTMLButtonElement>(null);

  const links: { label: string; page: Page }[] = [
    { label: copy.nav.home, page: 'home' },
    { label: copy.nav.planner, page: 'planner' },
    { label: copy.nav.tasks, page: 'tasks' },
  ];

  useEffect(() => {
    if (!langOpen) return;

    const handleMouseDown = (event: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(event.target as Node)) {
        setLangOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLangOpen(false);
        langTriggerRef.current?.focus();
      }
    };

    document.addEventListener('mousedown', handleMouseDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleMouseDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [langOpen]);

  const toggleLanguageMenu = () => {
    if (!langOpen && menuOpen) onToggleMenu();
    setLangOpen((open) => !open);
  };

  const closeLanguageMenu = () => {
    setLangOpen(false);
    langTriggerRef.current?.focus();
  };

  return (
    <header className="site-header">
      <button className="brand" type="button" onClick={() => onNavigate('home')}>
        <span className="brand-mark"><Check size={19} strokeWidth={3} /></span>
        <span>{copy.brand}</span>
      </button>

      <nav className={`main-nav ${menuOpen ? 'is-open' : ''}`} aria-label={copy.common.mainNavigation}>
        {links.map((link) => (
          <button
            className={`nav-link ${page === link.page ? 'is-active' : ''}`}
            type="button"
            key={link.page}
            onClick={() => onNavigate(link.page)}
          >
            {link.label}
          </button>
        ))}
      </nav>

      <div className="header-actions">
        <div className="language-dropdown" ref={langRef}>
          <button
            ref={langTriggerRef}
            className="language-trigger"
            type="button"
            aria-haspopup="menu"
            aria-expanded={langOpen}
            aria-controls="language-menu"
            aria-label={copy.common.language}
            onClick={toggleLanguageMenu}
          >
            {languageOptions.find((option) => option.code === language)?.label}
            <ChevronDown size={15} className={langOpen ? 'is-open' : ''} />
          </button>
          {langOpen && (
            <div className="language-menu" id="language-menu" role="menu" aria-label={copy.common.language}>
              {languageOptions.map((option) => (
                <button
                  className={`language-option ${language === option.code ? 'is-active' : ''}`}
                  type="button"
                  role="menuitemradio"
                  aria-checked={language === option.code}
                  key={option.code}
                  onClick={() => {
                    onLanguageChange(option.code);
                    closeLanguageMenu();
                  }}
                >
                  <span>{option.name}</span>
                  {language === option.code && <Check size={15} strokeWidth={3} />}
                </button>
              ))}
            </div>
          )}
        </div>
        <button className="menu-toggle" type="button" aria-label={menuOpen ? copy.common.closeMenu : copy.common.openMenu} onClick={onToggleMenu}>
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>
    </header>
  );
}

type HomePageProps = {
  onNavigate: (page: Page) => void;
  tasks: Task[];
  completedCount: number;
  copy: AppCopy;
};

function HomePage({ onNavigate, tasks, completedCount, copy }: HomePageProps) {
  const previewTasks = copy.home.previewTasks;

  return (
    <>
      <section className="hero-section">
        <div className="hero-copy">
          <div className="eyebrow light-eyebrow"><span className="eyebrow-dot" /> {copy.home.eyebrow}</div>
          <h1>{copy.home.titleFirst}<br /><em>{copy.home.titleSecond}</em></h1>
          <p>{copy.home.description}</p>
          <div className="hero-actions">
            <button className="button button-primary" type="button" onClick={() => onNavigate('planner')}>
              {copy.home.start}
              <ArrowRight size={18} />
            </button>
            <button className="text-button light-text-button" type="button" onClick={() => onNavigate('tasks')}>
              {copy.home.viewList} <ArrowUpRight size={17} />
            </button>
          </div>
        </div>

        <div className="hero-visual" aria-label={copy.home.previewTitle}>
          <div className="visual-orbit orbit-one" />
          <div className="visual-orbit orbit-two" />
          <div className="preview-card">
            <div className="preview-heading">
              <div>
                <span className="card-kicker">{copy.home.previewKicker}</span>
                <strong>{copy.home.previewTitle}</strong>
              </div>
              <span className="count-pill">{copy.home.previewCount(completedCount || 1, tasks.length || 3)}</span>
            </div>
            <div className="preview-list">
              {previewTasks.map((task) => (
                <div className={`preview-task ${task.completed ? 'is-complete' : ''}`} key={task.title}>
                  <span className="task-check small-check">{task.completed && <Check size={12} strokeWidth={3} />}</span>
                  <span>{task.title}</span>
                </div>
              ))}
            </div>
            <div className="preview-footer"><ShieldCheck size={15} /> {copy.home.previewFooter}</div>
          </div>
        </div>
      </section>

      <section className="how-section">
        <div className="section-heading">
          <div>
            <span className="section-kicker">{copy.home.sectionKicker}</span>
            <h2>{copy.home.sectionTitle}</h2>
          </div>
          <p>{copy.home.sectionDescription}</p>
        </div>
        <div className="steps-grid">
          <StepCard number={copy.home.steps[0].number} icon={<Plus size={19} />} title={copy.home.steps[0].title} text={copy.home.steps[0].text} />
          <StepCard number={copy.home.steps[1].number} icon={<Check size={19} />} title={copy.home.steps[1].title} text={copy.home.steps[1].text} />
          <StepCard number={copy.home.steps[2].number} icon={<ClipboardCheck size={19} />} title={copy.home.steps[2].title} text={copy.home.steps[2].text} />
        </div>
      </section>
    </>
  );
}

type StepCardProps = {
  number: string;
  icon: React.ReactNode;
  title: string;
  text: string;
};

function StepCard({ number, icon, title, text }: StepCardProps) {
  return (
    <article className="step-card">
      <div className="step-number">{number}</div>
      <div className="step-icon">{icon}</div>
      <div>
        <h3>{title}</h3>
        <p>{text}</p>
      </div>
    </article>
  );
}

type PlannerPageProps = {
  value: string;
  dateValue: string;
  actionState: ActionState;
  onChange: (value: string) => void;
  onDateChange: (value: string) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => Promise<void>;
  onNavigate: (page: Page) => void;
  copy: AppCopy;
};

function PlannerPage({ value, dateValue, actionState, onChange, onDateChange, onSubmit, onNavigate, copy }: PlannerPageProps) {
  return (
    <section className="inner-page planner-page">
      <button className="back-link" type="button" onClick={() => onNavigate('home')}><ArrowLeft size={16} /> {copy.common.backHome}</button>
      <div className="page-intro">
        <span className="section-kicker">{copy.planner.kicker}</span>
        <h1>{copy.planner.title}</h1>
        <p>{copy.planner.description}</p>
      </div>

      <div className="planner-layout">
        <form className="task-form-card" onSubmit={onSubmit}>
          <div className="form-card-heading">
            <span className="form-icon"><ListTodo size={20} /></span>
            <div>
              <span className="card-kicker">{copy.planner.formKicker}</span>
              <h2>{copy.planner.formTitle}</h2>
            </div>
          </div>
          <label htmlFor="task-title">{copy.planner.fieldLabel}</label>
          <input
            id="task-title"
            value={value}
            onChange={(event) => onChange(event.target.value)}
            placeholder={copy.planner.placeholder}
            maxLength={120}
            autoComplete="off"
          />
          <p className="field-hint">{copy.planner.hint}</p>
          <div className="date-field">
            <label htmlFor="task-date">{copy.planner.dateLabel}</label>
            <input
              id="task-date"
              type="date"
              value={dateValue}
              onChange={(event) => onDateChange(event.target.value)}
            />
            <p className="field-hint">{copy.planner.dateHint}</p>
          </div>
          <div className="form-actions">
            <button className="button button-soft" type="submit" disabled={!value.trim() || actionState === 'loading'}>
              <Plus size={17} />
              {actionState === 'loading' ? copy.planner.adding : copy.planner.add}
            </button>
            <button className="text-button" type="button" onClick={() => onNavigate('tasks')}>
              {copy.common.toTasks} <ArrowRight size={17} />
            </button>
          </div>
        </form>

        <aside className="tip-card">
          <div className="tip-icon"><Sparkles size={21} /></div>
          <span className="card-kicker">{copy.planner.tipKicker}</span>
          <h2>{copy.planner.tipTitle}</h2>
          <p>{copy.planner.tipText}</p>
          <div className="tip-line"><span /> {copy.planner.tipLine}</div>
        </aside>
      </div>
    </section>
  );
}

type TasksPageProps = {
  tasks: Task[];
  dueDates: DueDates;
  completedCount: number;
  progress: number;
  isLoading: boolean;
  activeTaskId: string;
  onToggle: (task: Task) => Promise<void>;
  onDelete: (taskId: string) => Promise<void>;
  onClearRequest: () => void;
  onNavigate: (page: Page) => void;
  copy: AppCopy;
  language: Language;
};

function TasksPage({ tasks, dueDates, completedCount, progress, isLoading, activeTaskId, onToggle, onDelete, onClearRequest, onNavigate, copy, language }: TasksPageProps) {
  const [viewMode, setViewMode] = useState<CalendarView>('list');
  const [sortBy, setSortBy] = useState<SortMode>('added');
  const [calendarMonth, setCalendarMonth] = useState(() => new Date(new Date().getFullYear(), new Date().getMonth(), 1));
  const [selectedDate, setSelectedDate] = useState(() => dateKey(new Date()));
  const locale = localeByLanguage[language];
  const selectedTasks = useMemo(
    () => tasks.filter((task) => taskDateKey(task) === selectedDate),
    [selectedDate, tasks],
  );
  const sortedTasks = useMemo(() => {
    if (sortBy === 'added') return tasks;

    return [...tasks].sort((a, b) => {
      const aDate = dueDates[a.id];
      const bDate = dueDates[b.id];

      if (aDate && bDate) return aDate.localeCompare(bDate);
      if (aDate) return -1;
      if (bDate) return 1;
      return 0;
    });
  }, [dueDates, sortBy, tasks]);
  const changeMonth = (offset: number) => {
    const nextMonth = new Date(calendarMonth.getFullYear(), calendarMonth.getMonth() + offset, 1);
    setCalendarMonth(nextMonth);
    setSelectedDate(dateKey(nextMonth));
  };
  return (
    <section className="inner-page tasks-page">
      <button className="back-link" type="button" onClick={() => onNavigate('home')}><ArrowLeft size={16} /> {copy.common.backHome}</button>
      <div className="page-intro">
        <span className="section-kicker">{copy.tasks.kicker}</span>
        <h1>{copy.tasks.title}</h1>
        <p>{copy.tasks.description}</p>
      </div>

      <div className="task-layout">
        <section className="task-list-card">
          <div className="list-heading">
            <div>
              <span className="card-kicker">{copy.tasks.listKicker}</span>
              <h2>{copy.tasks.listTitle}</h2>
            </div>
            <div className="tasks-controls">
              <div className="view-toggle" role="tablist" aria-label={copy.tasks.listTitle}>
                <button
                  className={viewMode === 'list' ? 'is-active' : ''}
                  type="button"
                  role="tab"
                  aria-selected={viewMode === 'list'}
                  onClick={() => setViewMode('list')}
                >
                  <ListTodo size={15} /> {copy.tasks.calendar.list}
                </button>
                <button
                  className={viewMode === 'calendar' ? 'is-active' : ''}
                  type="button"
                  role="tab"
                  aria-selected={viewMode === 'calendar'}
                  onClick={() => setViewMode('calendar')}
                >
                  <CalendarDays size={15} /> {copy.tasks.calendar.calendar}
                </button>
              </div>
              {viewMode === 'list' && (
                <div className="view-toggle sort-toggle" role="group" aria-label={copy.tasks.sortLabel}>
                  <button
                    className={sortBy === 'date' ? 'is-active' : ''}
                    type="button"
                    aria-pressed={sortBy === 'date'}
                    onClick={() => setSortBy('date')}
                  >
                    {copy.tasks.sortDate}
                  </button>
                  <button
                    className={sortBy === 'added' ? 'is-active' : ''}
                    type="button"
                    aria-pressed={sortBy === 'added'}
                    onClick={() => setSortBy('added')}
                  >
                    {copy.tasks.sortAdded}
                  </button>
                </div>
              )}
              <button className="button button-soft compact-button clear-list-button" type="button" onClick={onClearRequest} disabled={tasks.length === 0}>
                <Trash2 size={16} /> {copy.tasks.clearList}
              </button>
              <button className="button button-soft compact-button" type="button" onClick={() => onNavigate('planner')}>
                <Plus size={16} /> {copy.tasks.newTask}
              </button>
            </div>
          </div>

          {viewMode === 'list' ? (
            isLoading ? (
              <div className="empty-state"><div className="loading-ring" /><span>{copy.tasks.loading}</span></div>
            ) : tasks.length === 0 ? (
              <div className="empty-state">
                <div className="empty-icon"><ListTodo size={22} /></div>
                <strong>{copy.tasks.emptyTitle}</strong>
                <span>{copy.tasks.emptyText}</span>
                <button className="button button-primary compact-button" type="button" onClick={() => onNavigate('planner')}><Plus size={16} /> {copy.tasks.emptyAction}</button>
              </div>
            ) : (
              <div className="task-list">
                {sortedTasks.map((task, index) => (
                  <TaskRow
                    task={task}
                    number={index + 1}
                    busy={activeTaskId === task.id}
                    dueDate={dueDates[task.id] ?? null}
                    locale={locale}
                    onToggle={() => void onToggle(task)}
                    onDelete={() => void onDelete(task.id)}
                    copy={copy}
                    key={task.id}
                  />
                ))}
              </div>
            )
          ) : (
            <CalendarPanel
              calendarMonth={calendarMonth}
              selectedDate={selectedDate}
              selectedTasks={selectedTasks}
              tasks={tasks}
              dueDates={dueDates}
              activeTaskId={activeTaskId}
              isLoading={isLoading}
              locale={localeByLanguage[language]}
              copy={copy}
              onChangeMonth={changeMonth}
              onSelectDate={setSelectedDate}
              onToggle={onToggle}
              onDelete={onDelete}
            />
          )}
        </section>

        <aside className="progress-card">
          <div className="progress-topline"><span className="progress-icon"><Check size={18} /></span><span>{copy.tasks.progressLabel}</span></div>
          <div className="progress-ring" style={{ '--progress': `${progress}%` } as React.CSSProperties}>
            <div className="progress-ring-inner"><strong>{completedCount}</strong><span>{copy.tasks.progressOf(tasks.length)}</span></div>
          </div>
          <div className="progress-copy">
            <strong>{progress === 100 && tasks.length ? copy.tasks.progressComplete : progress ? copy.tasks.progressGood : copy.tasks.progressStart}</strong>
            <span>{progress ? copy.tasks.progressDetail(progress) : copy.tasks.progressStartDetail}</span>
          </div>
          <div className="progress-bar"><span style={{ width: `${progress}%` }} /></div>
          <p className="progress-caption">{copy.tasks.progressCaption}</p>
        </aside>
      </div>
    </section>
  );
}

type CalendarPanelProps = {
  calendarMonth: Date;
  selectedDate: string;
  selectedTasks: Task[];
  tasks: Task[];
  dueDates: DueDates;
  activeTaskId: string;
  isLoading: boolean;
  locale: string;
  copy: AppCopy;
  onChangeMonth: (offset: number) => void;
  onSelectDate: (date: string) => void;
  onToggle: (task: Task) => Promise<void>;
  onDelete: (taskId: string) => Promise<void>;
};

function CalendarPanel({
  calendarMonth,
  selectedDate,
  selectedTasks,
  tasks,
  dueDates,
  activeTaskId,
  isLoading,
  locale,
  copy,
  onChangeMonth,
  onSelectDate,
  onToggle,
  onDelete,
}: CalendarPanelProps) {
  const todayKey = dateKey(new Date());
  const monthLabel = new Intl.DateTimeFormat(locale, { month: 'long', year: 'numeric' }).format(calendarMonth);
  const selectedLabel = new Intl.DateTimeFormat(locale, {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(dateFromKey(selectedDate));
  const weekdays = Array.from({ length: 7 }, (_, index) => {
    const day = new Date(2021, 10, 1 + index);
    return new Intl.DateTimeFormat(locale, { weekday: 'short' }).format(day);
  });
  const calendarDays = useMemo(() => {
    const firstDayOffset = (calendarMonth.getDay() + 6) % 7;
    const daysInMonth = new Date(calendarMonth.getFullYear(), calendarMonth.getMonth() + 1, 0).getDate();
    const totalCells = Math.ceil((firstDayOffset + daysInMonth) / 7) * 7;

    return Array.from({ length: totalCells }, (_, index) => {
      const dayNumber = index - firstDayOffset + 1;
      return dayNumber < 1 || dayNumber > daysInMonth
        ? null
        : new Date(calendarMonth.getFullYear(), calendarMonth.getMonth(), dayNumber);
    });
  }, [calendarMonth]);
  const taskDates = useMemo(() => new Set(tasks.map(taskDateKey)), [tasks]);

  return (
    <div className="calendar-panel">
      <div className="calendar-toolbar">
        <button className="calendar-nav-button" type="button" aria-label={copy.tasks.calendar.previousMonth} onClick={() => onChangeMonth(-1)}>
          <ChevronLeft size={18} />
        </button>
        <strong>{monthLabel}</strong>
        <button className="calendar-nav-button" type="button" aria-label={copy.tasks.calendar.nextMonth} onClick={() => onChangeMonth(1)}>
          <ChevronRight size={18} />
        </button>
      </div>
      <div className="calendar-weekdays" aria-hidden="true">
        {weekdays.map((weekday) => <span key={weekday}>{weekday}</span>)}
      </div>
      <div className="calendar-grid">
        {calendarDays.map((day, index) => {
          if (!day) return <span className="calendar-day calendar-day-empty" aria-hidden="true" key={`empty-${index}`} />;

          const currentDateKey = dateKey(day);
          const isToday = currentDateKey === todayKey;
          const isSelected = currentDateKey === selectedDate;
          const hasTasks = taskDates.has(currentDateKey);

          return (
            <button
              className={`calendar-day ${isToday ? 'is-today' : ''} ${isSelected ? 'is-selected' : ''} ${hasTasks ? 'has-tasks' : ''}`}
              type="button"
              key={currentDateKey}
              title={isToday ? copy.tasks.calendar.today : undefined}
              aria-pressed={isSelected}
              onClick={() => onSelectDate(currentDateKey)}
            >
              <span className="calendar-day-number">{day.getDate()}</span>
              {hasTasks && <span className="calendar-task-dot" aria-hidden="true" />}
            </button>
          );
        })}
      </div>
      <div className="calendar-results">
        <div className="calendar-results-heading">
          <div>
            <span className="card-kicker">{copy.tasks.calendar.selectedDay}</span>
            <h3>{selectedLabel}</h3>
          </div>
          <span className="calendar-count">{copy.tasks.calendar.dayTasks(selectedTasks.length)}</span>
        </div>
        {isLoading ? (
          <div className="calendar-empty-state"><div className="loading-ring" /><span>{copy.tasks.loading}</span></div>
        ) : selectedTasks.length ? (
          <div className="task-list">
            {selectedTasks.map((task, index) => (
              <TaskRow
                task={task}
                number={index + 1}
                busy={activeTaskId === task.id}
                dueDate={dueDates[task.id] ?? null}
                locale={locale}
                onToggle={() => void onToggle(task)}
                onDelete={() => void onDelete(task.id)}
                copy={copy}
                key={task.id}
              />
            ))}
          </div>
        ) : (
          <div className="calendar-empty-state"><CalendarDays size={20} /><span>{copy.tasks.calendar.noTasks}</span></div>
        )}
      </div>
    </div>
  );
}

type TaskRowProps = {
  task: Task;
  number: number;
  busy: boolean;
  dueDate: string | null;
  locale: string;
  onToggle: () => void;
  onDelete: () => void;
  copy: AppCopy;
};

function TaskRow({ task, number, busy, dueDate, locale, onToggle, onDelete, copy }: TaskRowProps) {
  const isOverdue = dueDate !== null && !task.completed && dueDate < dateKey(new Date());

  return (
    <div className={`task-row ${task.completed ? 'is-complete' : ''} ${busy ? 'is-busy' : ''} ${isOverdue ? 'is-overdue' : ''}`}>
      <span className="task-index">{String(number).padStart(2, '0')}</span>
      <button className="task-toggle" type="button" aria-label={task.completed ? copy.tasks.toggleDone(task.title) : copy.tasks.toggleTodo(task.title)} onClick={onToggle} disabled={busy}>
        <span className="task-check">{task.completed && <Check size={14} strokeWidth={3} />}</span>
        <span className="task-title">{task.title}</span>
      </button>
      {dueDate && (
        <span
          className={`task-due ${isOverdue ? 'is-overdue' : ''}`}
          title={isOverdue ? copy.tasks.overdue : undefined}
        >
          <CalendarDays size={11} />
          {formatDueDate(dueDate, locale)}
        </span>
      )}
      <button className="delete-button" type="button" aria-label={copy.tasks.deleteTask(task.title)} onClick={onDelete} disabled={busy}>
        <Trash2 size={16} />
      </button>
    </div>
  );
}

function Footer({ copy }: { copy: AppCopy }) {
  return (
    <footer className="site-footer">
      <strong>{copy.footer.title}</strong>
      <span>{copy.footer.subtitle}</span>
    </footer>
  );
}

export default App;
