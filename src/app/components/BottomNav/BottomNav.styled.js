import styled from 'styled-components';

export const DesktopSidebar = styled.div`
  display: none;
  flex-direction: column;
  width: 256px;
  border-right: 1px solid ${props => props.theme.colors.border.main};
  padding: ${props => props.theme.spacing[4]};
  gap: ${props => props.theme.spacing[2]};
  
  @media (min-width: ${props => props.theme.breakpoints.lg}) {
    display: flex;
  }
`;

export const SidebarButton = styled.button`
  display: flex;
  align-items: center;
  gap: ${props => props.theme.spacing[3]};
  padding: ${props => props.theme.spacing[3]} ${props => props.theme.spacing[4]};
  border-radius: ${props => props.theme.borderRadius.xl};
  transition: all 0.2s;
  ${props => props.$active
    ? `
      background: linear-gradient(135deg, #ec4899, #a855f7);
      color: ${props.theme.colors.white};
    `
    : `
      color: ${props.theme.colors.text.secondary};
      &:hover {
        background: ${props.theme.colors.gray[100]};
      }
    `
  }
  
  svg {
    width: 20px;
    height: 20px;
  }
`;

export const WriteButton = styled.button`
  margin-top: ${props => props.theme.spacing[4]};
  display: flex;
  align-items: center;
  justify-content: center;
  gap: ${props => props.theme.spacing[2]};
  padding: ${props => props.theme.spacing[3]} ${props => props.theme.spacing[4]};
  background: linear-gradient(135deg, #ec4899, #a855f7);
  color: ${props => props.theme.colors.white};
  border-radius: ${props => props.theme.borderRadius.xl};
  box-shadow: ${props => props.theme.shadows.lg};
  transition: transform 0.2s;
  
  &:hover {
    transform: translateY(-1px);
  }
  
  svg {
    width: 20px;
    height: 20px;
  }
`;

export const MobileBottomNav = styled.div`
  display: flex;
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  background: ${props => props.theme.colors.white};
  border-top: 1px solid ${props => props.theme.colors.border.main};
  z-index: ${props => props.theme.zIndex.fixed};
  align-items: center;
  justify-content: space-around;
  padding: ${props => props.theme.spacing[2]};
  
  @media (min-width: ${props => props.theme.breakpoints.lg}) {
    display: none;
  }
`;

export const MobileNavButton = styled.button`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${props => props.theme.spacing[1]};
  padding: ${props => props.theme.spacing[2]} ${props => props.theme.spacing[4]};
  min-width: 0;
  
  svg {
    width: 24px;
    height: 24px;
    color: ${props => props.$active
      ? props.theme.colors.primary[500]
      : props.theme.colors.text.tertiary
    };
  }
  
  span {
    font-size: ${props => props.theme.fonts.size.xs};
    color: ${props => props.$active
      ? props.theme.colors.primary[500]
      : props.theme.colors.text.tertiary
    };
    font-weight: ${props => props.$active ? props.theme.fonts.weight.medium : props.theme.fonts.weight.normal};
  }
`;

export const FloatingWriteButton = styled.button`
  display: none;
  position: fixed;
  bottom: 80px;
  right: ${props => props.theme.spacing[4]};
  width: 56px;
  height: 56px;
  background: linear-gradient(135deg, #ec4899, #a855f7);
  color: ${props => props.theme.colors.white};
  border-radius: ${props => props.theme.borderRadius.full};
  box-shadow: ${props => props.theme.shadows.lg};
  z-index: ${props => props.theme.zIndex.fixed};
  align-items: center;
  justify-content: center;
  transition: transform 0.2s;
  
  &:hover {
    transform: scale(1.05);
  }
  
  svg {
    width: 24px;
    height: 24px;
  }
  
  @media (max-width: ${props => props.theme.breakpoints.lg}) {
    display: flex;
  }
`;

