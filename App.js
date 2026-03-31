import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { PaperProvider, ThemeProvider as StyledThemeProvider } from 'react-native-paper';
import { ThemeContext, ThemeProvider } from './src/Helpers/Colors/useTheme';
import { StatusBar } from 'react-native';
import Toast from "react-native-toast-message";
import StackNavigator from './src/Navigations/StackNavigator';

export default function App() {
  return (

    <ThemeProvider>
      <ThemedApp />
    </ThemeProvider>
  );
}

const ThemedApp = () => {
  const { theme } = React.useContext(ThemeContext);

  return (
    <>
      <PaperProvider theme={theme}>
        <StyledThemeProvider theme={theme}>
          <NavigationContainer>
            <StackNavigator />
          </NavigationContainer>
          <StatusBar />
        </StyledThemeProvider>
      </PaperProvider>
      <Toast />
    </>
  );
};
