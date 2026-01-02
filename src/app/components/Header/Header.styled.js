import styled from 'styled-components';

export const HeaderContainer = styled.header`
  position: sticky;
  top: 0;
  z-index: ${props => props.theme.zIndex.sticky};
  background: ${props => props.theme.colors.white};
  border-bottom: 1px solid ${props => props.theme.colors.border.main};
`;

export const HeaderContent = styled.div`
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 ${props => props.theme.spacing[4]};
  height: 64px;
  display: flex;
  align-items: center;
  gap: ${props => props.theme.spacing[4]};
`;

export const LogoSection = styled.div`
  display: flex;
  align-items: center;
  gap: ${props => props.theme.spacing[2]};
`;

export const MenuButton = styled.button`
  display: none;
  padding: ${props => props.theme.spacing[2]};
  border-radius: ${props => props.theme.borderRadius.lg};
  transition: background 0.2s;
  
  &:hover {
    background: ${props => props.theme.colors.gray[100]};
  }
  
  svg {
    width: 20px;
    height: 20px;
  }
  
  @media (max-width: ${props => props.theme.breakpoints.lg}) {
    display: block;
  }
`;

export const Logo = styled.h1`
  font-weight: ${props => props.theme.fonts.weight.bold};
  font-size: ${props => props.theme.fonts.size.xl};
  background: linear-gradient(135deg, #ec4899, #a855f7);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  cursor: pointer;
`;

export const SearchWrapper = styled.div`
  flex: 1;
  max-width: 448px;
  position: relative;
`;

export const SearchIconWrapper = styled.div`
  position: absolute;
  left: 12px;
  top: 50%;
  transform: translateY(-50%);
  width: 16px;
  height: 16px;
  color: ${props => props.theme.colors.text.tertiary};
  display: flex;
  align-items: center;
  justify-content: center;
  pointer-events: none;
  
  svg {
    width: 16px;
    height: 16px;
  }
`;

export const SearchInput = styled.input`
  width: 100%;
  padding: ${props => props.theme.spacing[2]} ${props => props.theme.spacing[4]};
  padding-left: 40px;
  background: ${props => props.theme.colors.gray[100]};
  border-radius: ${props => props.theme.borderRadius.full};
  border: none;
  font-size: ${props => props.theme.fonts.size.base};
  
  &:focus {
    outline: 2px solid ${props => props.theme.colors.primary[500]};
    outline-offset: 2px;
  }
`;

export const ActionSection = styled.div`
  display: flex;
  align-items: center;
  gap: ${props => props.theme.spacing[2]};
`;

export const ActionButton = styled.button`
  position: relative;
  padding: ${props => props.theme.spacing[2]};
  border-radius: ${props => props.theme.borderRadius.full};
  transition: background 0.2s;
  
  &:hover {
    background: ${props => props.theme.colors.gray[100]};
  }
  
  svg {
    width: 20px;
    height: 20px;
  }
`;

export const NotificationDot = styled.span`
  position: absolute;
  top: 4px;
  right: 4px;
  width: 8px;
  height: 8px;
  background: ${props => props.theme.colors.danger.main};
  border-radius: ${props => props.theme.borderRadius.full};
`;

export const ProfileButton = styled.button`
  padding: 0;
`;

export const ProfileImage = styled.img`
  width: 32px;
  height: 32px;
  border-radius: ${props => props.theme.borderRadius.full};
  object-fit: cover;
`;

export const MobileSearch = styled.div`
  display: block;
  padding: 0 ${props => props.theme.spacing[4]} ${props => props.theme.spacing[3]};
  position: relative;
  
  @media (min-width: ${props => props.theme.breakpoints.sm}) {
    display: none;
  }
`;

