import styled from 'styled-components';

export const AppContainer = styled.div`
  min-height: 100vh;
  background: ${props => props.theme.colors.background.secondary};
`;

export const MainLayout = styled.div`
  display: flex;
  min-height: calc(100vh - 64px);
`;

export const MainContent = styled.main`
  flex: 1;
  min-width: 0;
`;

