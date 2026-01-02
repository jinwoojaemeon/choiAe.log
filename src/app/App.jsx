import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from 'styled-components';
import { DndProvider } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import theme from '../styles/theme';
import GlobalStyle from '../styles/GlobalStyle';
import { Header } from './components/Header';
import { BottomNav } from './components/BottomNav';
import HomeFeedPage from './pages/HomeFeedPage';
import MyPage from './pages/MyPage';
import IdolHubPage from './pages/IdolHubPage';
import SettingsPage from './pages/SettingsPage';
import useAppStore from '../store/appStore';
import { CURRENT_USER } from './data/mockData';
import * as S from './App.styled';

function App() {
  const currentView = useAppStore((state) => state.currentView);
  const setCurrentView = useAppStore((state) => state.setCurrentView);

  return (
    <ThemeProvider theme={theme}>
      <GlobalStyle />
      <DndProvider backend={HTML5Backend}>
        <BrowserRouter>
          <S.AppContainer>
            <Header userAvatar={CURRENT_USER.avatar} />
            
            <S.MainLayout>
              <BottomNav currentView={currentView} onViewChange={setCurrentView} />
              
              <S.MainContent>
                <Routes>
                  <Route path="/" element={<Navigate to="/my" replace />} />
                  <Route path="/home" element={<HomeFeedPage />} />
                  <Route path="/explore" element={<IdolHubPage />} />
                  <Route path="/my" element={<MyPage />} />
                  <Route path="/settings" element={<SettingsPage />} />
                  <Route path="*" element={<Navigate to="/my" replace />} />
                </Routes>
              </S.MainContent>
            </S.MainLayout>
          </S.AppContainer>
        </BrowserRouter>
      </DndProvider>
    </ThemeProvider>
  );
}

export default App;

