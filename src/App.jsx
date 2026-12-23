import { Suspense, lazy, useEffect, useState } from 'react';
import { TRANSLATIONS } from './data/translations';
import { useGitHubData } from './hooks/useGitHubData';
import { Navbar } from './components/Navbar';
import { HeroBento } from './components/HeroBento';
import { FeaturedSection } from './components/FeaturedSection';
import { ProjectsExplorer } from './components/ProjectsExplorer';
import { StackAndContact } from './components/StackAndContact';

const loadProjectModal = () =>
  import('./components/ProjectModal').then((m) => ({ default: m.ProjectModal }));
const ProjectModal = lazy(loadProjectModal);

const LANG_STORAGE_KEY = 'nicolas_portfolio_lang';

export default function App() {
  const [lang, setLang] = useState(() => {
    try {
      const saved = localStorage.getItem(LANG_STORAGE_KEY);
      if (saved === 'pt' || saved === 'en') return saved;
    } catch {}
    return 'pt';
  });

  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [selectedLanguage, setSelectedLanguage] = useState('all');
  const [sortBy, setSortBy] = useState('recent');
  const [showMeta, setShowMeta] = useState(false);
  const [activeRepo, setActiveRepo] = useState(null);

  const { profile, repos, stats, source, loading, refresh } = useGitHubData();
  const t = TRANSLATIONS[lang];

  // Fetch the README viewer once the page is idle, so the first open feels instant
  useEffect(() => {
    const id = setTimeout(loadProjectModal, 2500);
    return () => clearTimeout(id);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {}
  }, [lang]);

  const jumpToProjectsWithCategory = (cat) => {
    setCategory(cat);
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  const jumpToProjectsWithLanguage = (languageName) => {
    setSelectedLanguage(languageName);
    if (languageName !== 'all') {
      document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-page text-fg">
      <Navbar
        profile={profile}
        lang={lang}
        setLang={setLang}
        t={t}
        source={source}
        loading={loading}
        onRefresh={refresh}
      />

      <main>
        <HeroBento
          profile={profile}
          repos={repos}
          stats={stats}
          lang={lang}
          t={t}
          loading={loading}
          onRefresh={refresh}
          onSelectCategory={jumpToProjectsWithCategory}
          onSelectLanguage={jumpToProjectsWithLanguage}
          activeLanguage={selectedLanguage}
          onOpenRepo={setActiveRepo}
        />

        <FeaturedSection
          repos={repos}
          lang={lang}
          t={t}
          onOpenRepo={setActiveRepo}
        />

        <ProjectsExplorer
          repos={repos}
          languages={stats.languages}
          lang={lang}
          t={t}
          search={search}
          setSearch={setSearch}
          category={category}
          setCategory={setCategory}
          selectedLanguage={selectedLanguage}
          setSelectedLanguage={setSelectedLanguage}
          sortBy={sortBy}
          setSortBy={setSortBy}
          showMeta={showMeta}
          setShowMeta={setShowMeta}
          onOpenRepo={setActiveRepo}
        />

        <StackAndContact t={t} />
      </main>

      {activeRepo && (
        <Suspense fallback={null}>
          <ProjectModal repo={activeRepo} lang={lang} t={t} onClose={() => setActiveRepo(null)} />
        </Suspense>
      )}
    </div>
  );
}
