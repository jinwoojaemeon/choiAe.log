import styled from 'styled-components';

export const Container = styled.div`
  max-width: 1152px;
  margin: 0 auto;
  padding: ${props => props.theme.spacing[4]};
  padding-bottom: 80px;
  
  @media (min-width: ${props => props.theme.breakpoints.lg}) {
    padding-bottom: ${props => props.theme.spacing[8]};
  }
`;

export const Grid = styled.div`
  margin-top: ${props => props.theme.spacing[6]};
  display: grid;
  gap: ${props => props.theme.spacing[6]};
  
  @media (min-width: ${props => props.theme.breakpoints.lg}) {
    grid-template-columns: 1fr 1fr;
  }
`;

export const SettingsSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${props => props.theme.spacing[6]};
`;

export const SectionHeader = styled.div`
  margin-bottom: ${props => props.theme.spacing[6]};
`;

export const SectionTitle = styled.h2`
  font-weight: ${props => props.theme.fonts.weight.bold};
  font-size: ${props => props.theme.fonts.size['2xl']};
  margin-bottom: ${props => props.theme.spacing[4]};
`;

export const SectionDescription = styled.p`
  color: ${props => props.theme.colors.text.tertiary};
`;

export const SettingCard = styled.div`
  background: ${props => props.theme.colors.white};
  border-radius: ${props => props.theme.borderRadius.xl};
  padding: ${props => props.theme.spacing[6]};
  box-shadow: ${props => props.theme.shadows.sm};
`;

export const SettingHeader = styled.div`
  display: flex;
  align-items: center;
  gap: ${props => props.theme.spacing[2]};
  margin-bottom: ${props => props.theme.spacing[4]};
  
  svg {
    width: 20px;
    height: 20px;
    color: ${props => props.theme.colors.primary[500]};
  }
`;

export const SettingTitle = styled.h3`
  font-weight: ${props => props.theme.fonts.weight.semibold};
`;

export const OptionList = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${props => props.theme.spacing[2]};
`;

export const OptionButton = styled.button`
  width: 100%;
  display: flex;
  align-items: center;
  gap: ${props => props.theme.spacing[3]};
  padding: ${props => props.theme.spacing[3]} ${props => props.theme.spacing[4]};
  border-radius: ${props => props.theme.borderRadius.lg};
  transition: all 0.2s;
  text-align: left;
  ${props => props.$active
    ? `
      background: linear-gradient(135deg, #ec4899, #a855f7);
      color: ${props.theme.colors.white};
    `
    : `
      background: ${props.theme.colors.gray[100]};
      color: ${props.theme.colors.text.secondary};
      &:hover {
        background: ${props.theme.colors.gray[200]};
      }
    `
  }
  
  svg {
    width: 20px;
    height: 20px;
  }
  
  span:last-child {
    margin-left: auto;
  }
`;

export const OptionsList = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${props => props.theme.spacing[4]};
`;

export const OptionRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  color: ${props => props.theme.colors.text.secondary};
`;

export const ToggleButton = styled.button`
  position: relative;
  width: 48px;
  height: 24px;
  border-radius: ${props => props.theme.borderRadius.full};
  transition: background-color 0.2s;
  background-color: ${props => props.$active
    ? props.theme.colors.primary[500]
    : props.theme.colors.gray[300]
  };
`;

export const ToggleThumb = styled.div`
  position: absolute;
  top: 2px;
  left: ${props => props.$active ? '24px' : '2px'};
  width: 20px;
  height: 20px;
  background: ${props => props.theme.colors.white};
  border-radius: ${props => props.theme.borderRadius.full};
  box-shadow: ${props => props.theme.shadows.sm};
  transition: left 0.2s;
`;

export const OptionGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: ${props => props.theme.spacing[2]};
`;

export const OptionLabel = styled.label`
  color: ${props => props.theme.colors.text.secondary};
  display: flex;
  align-items: center;
  gap: ${props => props.theme.spacing[2]};
  
  svg {
    width: 16px;
    height: 16px;
  }
`;

export const OptionButtons = styled.div`
  display: flex;
  gap: ${props => props.theme.spacing[2]};
`;

export const PreviewSection = styled.div`
  @media (min-width: ${props => props.theme.breakpoints.lg}) {
    position: sticky;
    top: 80px;
    align-self: start;
  }
`;

export const PreviewCard = styled.div`
  background: ${props => props.theme.colors.white};
  border-radius: ${props => props.theme.borderRadius.xl};
  padding: ${props => props.theme.spacing[6]};
  box-shadow: ${props => props.theme.shadows.sm};
`;

export const PreviewTitle = styled.h3`
  font-weight: ${props => props.theme.fonts.weight.semibold};
  margin-bottom: ${props => props.theme.spacing[4]};
`;

export const PreviewBox = styled.div`
  border: 2px solid ${props => props.theme.colors.border.main};
  border-radius: ${props => props.theme.borderRadius.lg};
  padding: ${props => props.theme.spacing[4]};
  background: ${props => props.theme.colors.background.secondary};
`;

export const PreviewItem = styled.div`
  background: ${props => props.theme.colors.white};
  border-radius: ${props => {
    const radiusMap = { sm: '0.5rem', md: '0.75rem', lg: '1rem' };
    return radiusMap[props.$borderRadius] || '0.75rem';
  }};
  padding: ${props => props.theme.spacing[4]};
  ${props => props.$cardShadow && `box-shadow: ${props.theme.shadows.md};`}
  font-family: ${props => {
    const fontMap = { serif: 'Georgia, serif', mono: 'monospace', default: 'inherit' };
    return fontMap[props.$font] || 'inherit';
  }};
`;

export const PreviewHeader = styled.div`
  display: flex;
  align-items: center;
  gap: ${props => props.theme.spacing[3]};
  margin-bottom: ${props => props.theme.spacing[3]};
`;

export const PreviewAvatar = styled.div`
  width: 40px;
  height: 40px;
  border-radius: ${props => props.theme.borderRadius.full};
  background: linear-gradient(135deg, #ec4899, #a855f7);
`;

export const PreviewTitleText = styled.h4`
  font-weight: ${props => props.theme.fonts.weight.semibold};
  margin-bottom: ${props => props.theme.spacing[2]};
`;

export const PreviewText = styled.p`
  color: ${props => props.theme.colors.text.tertiary};
  font-size: ${props => props.theme.fonts.size.sm};
  margin-bottom: ${props => props.theme.spacing[3]};
`;

export const PreviewActions = styled.div`
  display: flex;
  gap: ${props => props.theme.spacing[4]};
  font-size: ${props => props.theme.fonts.size.sm};
  color: ${props => props.theme.colors.text.tertiary};
`;

export const PreviewNote = styled.p`
  font-size: ${props => props.theme.fonts.size.sm};
  color: ${props => props.theme.colors.text.tertiary};
  margin-top: ${props => props.theme.spacing[4]};
  text-align: center;
`;

