import styled from 'styled-components';

export const PostCardContainer = styled.div`
  background: ${props => props.theme.colors.white};
  border-radius: ${props => props.theme.borderRadius.xl};
  overflow: hidden;
  transition: box-shadow 0.2s;
  ${props => props.$cardShadow && `
    box-shadow: ${props.theme.shadows.sm};
    &:hover {
      box-shadow: ${props.theme.shadows.md};
    }
  `}
`;

export const PostHeader = styled.div`
  padding: ${props => props.theme.spacing[4]};
  padding-bottom: ${props => props.theme.spacing[2]};
  display: flex;
  align-items: center;
  gap: ${props => props.theme.spacing[3]};
`;

export const Avatar = styled.img`
  width: 40px;
  height: 40px;
  border-radius: ${props => props.theme.borderRadius.full};
  object-fit: cover;
`;

export const PostInfo = styled.div`
  flex: 1;
  min-width: 0;
`;

export const UserInfo = styled.div`
  display: flex;
  align-items: center;
  gap: ${props => props.theme.spacing[2]};
`;

export const UserName = styled.span`
  font-weight: ${props => props.theme.fonts.weight.medium};
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`;

export const Separator = styled.span`
  color: ${props => props.theme.colors.text.tertiary};
  font-size: ${props => props.theme.fonts.size.sm};
`;

export const TimeAgo = styled.span`
  color: ${props => props.theme.colors.text.tertiary};
  font-size: ${props => props.theme.fonts.size.sm};
  white-space: nowrap;
`;

export const MetaInfo = styled.div`
  display: flex;
  align-items: center;
  gap: ${props => props.theme.spacing[2]};
  margin-top: 2px;
`;

export const CategoryBadge = styled.span`
  padding: 2px 8px;
  border-radius: ${props => props.theme.borderRadius.base};
  background-color: ${props => props.theme.colors.gray[100]};
  color: ${props => props.theme.colors.gray[600]};
  font-size: ${props => props.theme.fonts.size.xs};
`;

export const PostContent = styled.div`
  padding: 0 ${props => props.theme.spacing[4]} ${props => props.theme.spacing[2]};
`;

export const PostTitle = styled.h3`
  font-weight: ${props => props.theme.fonts.weight.semibold};
  margin-bottom: ${props => props.theme.spacing[1]};
`;

export const PostText = styled.p`
  color: ${props => props.theme.colors.text.secondary};
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
`;

export const PostImageWrapper = styled.div`
  padding: 0 ${props => props.theme.spacing[4]} ${props => props.theme.spacing[2]};
`;

export const PostImage = styled.img`
  width: 100%;
  aspect-ratio: 16 / 9;
  object-fit: cover;
  border-radius: ${props => props.theme.borderRadius.lg};
`;

export const PostActions = styled.div`
  padding: ${props => props.theme.spacing[3]} ${props => props.theme.spacing[4]};
  display: flex;
  align-items: center;
  gap: ${props => props.theme.spacing[4]};
  border-top: 1px solid ${props => props.theme.colors.border.light};
`;

export const ActionButton = styled.button`
  display: flex;
  align-items: center;
  gap: 6px;
  transition: color 0.2s;
  color: ${props => props.$active ? props.$color : props.theme.colors.text.tertiary};
  ${props => props.$mlAuto && 'margin-left: auto;'}
  
  &:hover {
    color: ${props => props.$color};
  }
  
  svg {
    width: 20px;
    height: 20px;
    
    &.filled {
      fill: currentColor;
    }
  }
  
  span {
    font-size: ${props => props.theme.fonts.size.sm};
  }
`;

