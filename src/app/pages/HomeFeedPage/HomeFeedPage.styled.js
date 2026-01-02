import styled from 'styled-components';

export const Container = styled.div`
  max-width: 672px;
  margin: 0 auto;
  padding: ${props => props.theme.spacing[4]};
  padding-bottom: 80px;
  
  @media (min-width: ${props => props.theme.breakpoints.lg}) {
    padding-bottom: ${props => props.theme.spacing[8]};
  }
`;

export const WritePrompt = styled.div`
  margin-top: ${props => props.theme.spacing[4]};
  margin-bottom: ${props => props.theme.spacing[6]};
  background: ${props => props.theme.colors.white};
  border-radius: ${props => props.theme.borderRadius.xl};
  padding: ${props => props.theme.spacing[4]};
  box-shadow: ${props => props.theme.shadows.sm};
  display: flex;
  align-items: center;
  gap: ${props => props.theme.spacing[3]};
`;

export const PromptAvatar = styled.img`
  width: 40px;
  height: 40px;
  border-radius: ${props => props.theme.borderRadius.full};
  object-fit: cover;
`;

export const PromptInput = styled.input`
  flex: 1;
  padding: ${props => props.theme.spacing[2]} ${props => props.theme.spacing[4]};
  background: ${props => props.theme.colors.gray[100]};
  border-radius: ${props => props.theme.borderRadius.full};
  border: none;
  outline: none;
`;

export const FilterContainer = styled.div`
  margin-bottom: ${props => props.theme.spacing[6]};
  display: flex;
  align-items: center;
  gap: ${props => props.theme.spacing[2]};
  overflow-x: auto;
  padding-bottom: ${props => props.theme.spacing[2]};
  
  &::-webkit-scrollbar {
    display: none;
  }
`;

export const FilterButton = styled.button`
  padding: ${props => props.theme.spacing[2]} ${props => props.theme.spacing[4]};
  border-radius: ${props => props.theme.borderRadius.full};
  white-space: nowrap;
  transition: all 0.2s;
  ${props => props.$active
    ? `
      background: linear-gradient(135deg, #ec4899, #a855f7);
      color: ${props.theme.colors.white};
    `
    : `
      background: ${props.theme.colors.gray[100]};
      color: ${props.theme.colors.text.secondary};
    `
  }
  
  &:hover {
    transform: scale(1.05);
  }
`;

export const PostsList = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${props => props.theme.spacing[4]};
`;

export const LoadingText = styled.p`
  padding: ${props => props.theme.spacing[8]} 0;
  text-align: center;
  color: ${props => props.theme.colors.text.tertiary};
`;

