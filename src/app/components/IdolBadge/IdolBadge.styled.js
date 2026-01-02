import styled from 'styled-components';

const sizeStyles = {
  sm: {
    padding: '4px 8px',
    gap: '4px',
    imageSize: '16px',
  },
  md: {
    padding: '6px 12px',
    gap: '6px',
    imageSize: '20px',
  },
  lg: {
    padding: '8px 16px',
    gap: '8px',
    imageSize: '24px',
  },
};

export const BadgeContainer = styled.div`
  display: inline-flex;
  align-items: center;
  border-radius: ${props => props.theme.borderRadius.full};
  transition: all 0.2s;
  padding: ${props => sizeStyles[props.$size].padding};
  gap: ${props => sizeStyles[props.$size].gap};
  background-color: ${props => `${props.$color}20`};
  border: 1px solid ${props => `${props.$color}40`};
  color: ${props => props.$color};
`;

export const BadgeImage = styled.img`
  width: ${props => sizeStyles[props.$size].imageSize};
  height: ${props => sizeStyles[props.$size].imageSize};
  border-radius: ${props => props.theme.borderRadius.full};
  object-fit: cover;
`;

export const BadgeText = styled.span`
  white-space: nowrap;
`;

