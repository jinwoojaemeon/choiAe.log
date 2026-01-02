import { Home, Compass, User, Settings, BookOpen, PlusCircle } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import * as S from './BottomNav.styled';

/**
 * @param {Object} props
 * @param {'home' | 'explore' | 'my' | 'settings'} props.currentView
 * @param {Function} props.onViewChange
 */
export function BottomNav({ currentView, onViewChange }) {
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { id: 'my', icon: BookOpen, label: '내 공간', path: '/my' },
    { id: 'home', icon: Home, label: '피드', path: '/home' },
    { id: 'explore', icon: Compass, label: '아이돌', path: '/explore' },
    { id: 'settings', icon: Settings, label: '설정', path: '/settings' },
  ];

  const handleNavClick = (item) => {
    onViewChange(item.id);
    navigate(item.path);
  };

  return (
    <>
      {/* 데스크톱 사이드바 */}
      <S.DesktopSidebar>
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentView === item.id;

          return (
            <S.SidebarButton
              key={item.id}
              onClick={() => handleNavClick(item)}
              $active={isActive}
            >
              <Icon />
              <span>{item.label}</span>
            </S.SidebarButton>
          );
        })}

        {/* 글쓰기 버튼 */}
        <S.WriteButton>
          <PlusCircle />
          <span>새 글 작성</span>
        </S.WriteButton>
      </S.DesktopSidebar>

      {/* 모바일 하단 네비게이션 */}
      <S.MobileBottomNav>
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentView === item.id;

          return (
            <S.MobileNavButton
              key={item.id}
              onClick={() => handleNavClick(item)}
              $active={isActive}
            >
              <Icon />
              <span>{item.label}</span>
            </S.MobileNavButton>
          );
        })}
      </S.MobileBottomNav>

      {/* 모바일 플로팅 글쓰기 버튼 */}
      <S.FloatingWriteButton>
        <PlusCircle />
      </S.FloatingWriteButton>
    </>
  );
}

