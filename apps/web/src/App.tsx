import { HashRouter, Route, Routes } from 'react-router-dom';
import { AppShell } from './layout/AppShell';
import { ListPage } from './pages/ListPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { PlanPage } from './pages/PlanPage';
import { ProfilePage } from './pages/ProfilePage';
import { RecipesPage } from './pages/RecipesPage';
import { ShowcasePage } from './pages/ShowcasePage';

// HashRouter: GitHub Pages не умеет отдавать index.html для произвольных путей.
export function App() {
  return (
    <HashRouter>
      <Routes>
        <Route element={<AppShell />}>
          <Route path="/" element={<PlanPage />} />
          <Route path="/recipes" element={<RecipesPage />} />
          <Route path="/list" element={<ListPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/ui" element={<ShowcasePage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </HashRouter>
  );
}
