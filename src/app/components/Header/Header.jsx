import { Search, Bell, Menu } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import * as S from './Header.styled';

/**
 * @param {Object} props
 * @param {Function} [props.onMenuClick]
 * @param {string} [props.userAvatar]
 */
export function Header({ onMenuClick, userAvatar }) {
  const navigate = useNavigate();

  return (
    <S.HeaderContainer>
      <S.HeaderContent>
        {/* 로고 */}
        <S.LogoSection>
          <S.MenuButton onClick={onMenuClick} className="lg-hidden">
            <Menu />
          </S.MenuButton>
          <S.Logo onClick={() => navigate('/')}>IdolLog</S.Logo>
        </S.LogoSection>

        {/* 검색 */}
        <S.SearchWrapper className="hidden sm-block">
          <S.SearchIconWrapper>
            <Search />
          </S.SearchIconWrapper>
          <S.SearchInput
            type="text"
            placeholder="아이돌, 글, 유저 검색..."
          />
        </S.SearchWrapper>

        {/* 우측 액션 */}
        <S.ActionSection>
          <S.ActionButton>
            <Bell />
            <S.NotificationDot />
          </S.ActionButton>

          <S.ProfileButton>
            <S.ProfileImage
              src={userAvatar || 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop'}
              alt="Profile"
            />
          </S.ProfileButton>
        </S.ActionSection>
      </S.HeaderContent>

      {/* 모바일 검색 */}
      <S.MobileSearch className="sm-hidden">
        <S.SearchIconWrapper>
          <Search />
        </S.SearchIconWrapper>
        <S.SearchInput
          type="text"
          placeholder="아이돌, 글, 유저 검색..."
        />
      </S.MobileSearch>
    </S.HeaderContainer>
  );
}

