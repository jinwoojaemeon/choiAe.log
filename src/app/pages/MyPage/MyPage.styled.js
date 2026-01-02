import styled from 'styled-components';

export const Container = styled.div`
  max-width: 1120px;
  margin: 0 auto;
  padding-bottom: 80px;
  
  @media (min-width: ${props => props.theme.breakpoints.lg}) {
    padding-bottom: ${props => props.theme.spacing[8]};
  }
`;

export const CoverImageContainer = styled.div`
  position: relative;
  height: 192px;
  overflow: hidden;
  
  @media (min-width: ${props => props.theme.breakpoints.lg}) {
    height: 288px;
  }
`;

export const CoverImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
`;

export const CoverOverlay = styled.div`
  position: absolute;
  inset: 0;
  background: linear-gradient(to top, rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.2), transparent);
`;

export const ProfileSection = styled.div`
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  padding: ${props => props.theme.spacing[4]};
  display: flex;
  align-items: end;
  gap: ${props => props.theme.spacing[4]};
`;

export const ProfileAvatar = styled.img`
  width: 96px;
  height: 96px;
  border-radius: ${props => props.theme.borderRadius.full};
  border: 4px solid ${props => props.theme.colors.white};
  object-fit: cover;
  box-shadow: ${props => props.theme.shadows.lg};
  
  @media (min-width: ${props => props.theme.breakpoints.lg}) {
    width: 128px;
    height: 128px;
  }
`;

export const ProfileInfo = styled.div`
  flex: 1;
  margin-bottom: ${props => props.theme.spacing[2]};
`;

export const ProfileName = styled.h2`
  font-weight: ${props => props.theme.fonts.weight.bold};
  font-size: ${props => props.theme.fonts.size['2xl']};
  color: ${props => props.theme.colors.white};
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.5);
  
  @media (min-width: ${props => props.theme.breakpoints.lg}) {
    font-size: ${props => props.theme.fonts.size['3xl']};
  }
`;

export const ProfileHandle = styled.p`
  color: rgba(255, 255, 255, 0.9);
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.5);
`;

export const SettingsButton = styled.button`
  margin-bottom: ${props => props.theme.spacing[2]};
  padding: ${props => props.theme.spacing[2]} ${props => props.theme.spacing[4]};
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(8px);
  border-radius: ${props => props.theme.borderRadius.lg};
  box-shadow: ${props => props.theme.shadows.md};
  transition: background 0.2s;
  
  &:hover {
    background: ${props => props.theme.colors.white};
  }
`;

export const Content = styled.div`
  padding: ${props => props.theme.spacing[4]};
  margin-top: ${props => props.theme.spacing[6]};
`;

export const InfoCard = styled.div`
  background: ${props => props.theme.colors.white};
  border-radius: ${props => props.theme.borderRadius.xl};
  padding: ${props => props.theme.spacing[4]};
  box-shadow: ${props => props.theme.shadows.sm};
  margin-bottom: ${props => props.theme.spacing[6]};
  
  @media (min-width: ${props => props.theme.breakpoints.lg}) {
    padding: ${props => props.theme.spacing[6]};
  }
`;

export const Bio = styled.p`
  color: ${props => props.theme.colors.text.secondary};
  margin-bottom: ${props => props.theme.spacing[4]};
`;

export const IdolList = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${props => props.theme.spacing[2]};
  margin-bottom: ${props => props.theme.spacing[4]};
`;

export const Stats = styled.div`
  display: flex;
  align-items: center;
  gap: ${props => props.theme.spacing[6]};
`;

export const StatItem = styled.div`
  display: flex;
  flex-direction: column;
`;

export const StatNumber = styled.span`
  font-weight: ${props => props.theme.fonts.weight.bold};
  font-size: ${props => props.theme.fonts.size.xl};
`;

export const StatLabel = styled.span`
  color: ${props => props.theme.colors.text.tertiary};
  margin-left: ${props => props.theme.spacing[1]};
`;

export const TabsContainer = styled.div`
  margin-bottom: ${props => props.theme.spacing[6]};
  display: flex;
  align-items: center;
  gap: ${props => props.theme.spacing[2]};
  overflow-x: auto;
  padding-bottom: ${props => props.theme.spacing[2]};
  background: ${props => props.theme.colors.white};
  border-radius: ${props => props.theme.borderRadius.xl};
  padding: ${props => props.theme.spacing[2]};
  box-shadow: ${props => props.theme.shadows.sm};
`;

export const TabButton = styled.button`
  flex-shrink: 0;
  padding: ${props => props.theme.spacing[3]} ${props => props.theme.spacing[6]};
  border-radius: ${props => props.theme.borderRadius.lg};
  white-space: nowrap;
  transition: all 0.2s;
  position: relative;
  ${props => props.$active
    ? `
      background: linear-gradient(135deg, #ec4899, #a855f7);
      color: ${props.theme.colors.white};
      box-shadow: ${props.theme.shadows.md};
    `
    : `
      background: ${props.theme.colors.gray[100]};
      color: ${props.theme.colors.text.secondary};
      &:hover {
        background: ${props.theme.colors.gray[200]};
      }
    `
  }
  
  span {
    font-weight: ${props => props.theme.fonts.weight.medium};
  }
`;

export const TabContent = styled.div`
  min-height: 200px;
`;

export const PostsList = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${props => props.theme.spacing[4]};
`;

export const EmptyState = styled.div`
  padding: ${props => props.theme.spacing[12]};
  text-align: center;
  color: ${props => props.theme.colors.text.tertiary};
  background: ${props => props.theme.colors.white};
  border-radius: ${props => props.theme.borderRadius.xl};
  box-shadow: ${props => props.theme.shadows.sm};
`;

