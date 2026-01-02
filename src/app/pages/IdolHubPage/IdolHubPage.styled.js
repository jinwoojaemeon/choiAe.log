import styled from 'styled-components';

export const Container = styled.div`
  max-width: 896px;
  margin: 0 auto;
  padding-bottom: 80px;
  
  @media (min-width: ${props => props.theme.breakpoints.lg}) {
    padding-bottom: ${props => props.theme.spacing[8]};
  }
`;

export const IdolSelector = styled.div`
  padding: ${props => props.theme.spacing[4]} ${props => props.theme.spacing[4]} ${props => props.theme.spacing[2]};
  display: flex;
  gap: ${props => props.theme.spacing[3]};
  overflow-x: auto;
  padding-bottom: ${props => props.theme.spacing[2]};
`;

export const IdolButton = styled.button`
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${props => props.theme.spacing[2]};
  padding: ${props => props.theme.spacing[3]};
  border-radius: ${props => props.theme.borderRadius.xl};
  transition: all 0.2s;
  ${props => props.$active
    ? `
      opacity: 1;
      box-shadow: 0 0 0 2px ${props.$color}, 0 0 0 4px ${props.$color}40;
    `
    : `
      opacity: 0.6;
      &:hover {
        opacity: 1;
      }
    `
  }
`;

export const IdolImage = styled.img`
  width: 64px;
  height: 64px;
  border-radius: ${props => props.theme.borderRadius.full};
  object-fit: cover;
`;

export const IdolInfo = styled.div`
  text-align: center;
`;

export const IdolName = styled.p`
  font-size: ${props => props.theme.fonts.size.sm};
  font-weight: ${props => props.theme.fonts.weight.medium};
`;

export const IdolGroup = styled.p`
  font-size: ${props => props.theme.fonts.size.xs};
  color: ${props => props.theme.colors.text.tertiary};
`;

export const IdolInfoCard = styled.div`
  margin: ${props => props.theme.spacing[4]};
  margin-top: ${props => props.theme.spacing[4]};
  border-radius: ${props => props.theme.borderRadius.xl};
  padding: ${props => props.theme.spacing[6]};
  color: ${props => props.theme.colors.white};
  background-color: ${props => props.$color};
  position: relative;
  overflow: hidden;
`;

export const IdolInfoTitle = styled.h2`
  font-weight: ${props => props.theme.fonts.weight.bold};
  font-size: ${props => props.theme.fonts.size['2xl']};
  margin-bottom: ${props => props.theme.spacing[1]};
`;

export const IdolInfoGroup = styled.p`
  opacity: 0.9;
  margin-bottom: ${props => props.theme.spacing[4]};
`;

export const IdolTags = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${props => props.theme.spacing[2]};
`;

export const IdolTag = styled.span`
  padding: ${props => props.theme.spacing[1]} ${props => props.theme.spacing[3]};
  border-radius: ${props => props.theme.borderRadius.full};
  background: rgba(255, 255, 255, 0.2);
  backdrop-filter: blur(4px);
  font-size: ${props => props.theme.fonts.size.sm};
`;

export const TabsContainer = styled.div`
  padding: ${props => props.theme.spacing[4]};
  margin-top: ${props => props.theme.spacing[6]};
  display: flex;
  align-items: center;
  gap: ${props => props.theme.spacing[2]};
  overflow-x: auto;
  padding-bottom: ${props => props.theme.spacing[2]};
`;

export const TabButton = styled.button`
  display: flex;
  align-items: center;
  gap: ${props => props.theme.spacing[2]};
  padding: ${props => props.theme.spacing[2]} ${props => props.theme.spacing[4]};
  border-radius: ${props => props.theme.borderRadius.lg};
  white-space: nowrap;
  transition: all 0.2s;
  ${props => props.$active
    ? `
      background-color: ${props.$color};
      color: ${props.theme.colors.white};
    `
    : `
      background: ${props.theme.colors.gray[100]};
      color: ${props.theme.colors.text.secondary};
    `
  }
`;

export const Content = styled.div`
  padding: ${props => props.theme.spacing[4]};
  margin-top: ${props => props.theme.spacing[6]};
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
`;

