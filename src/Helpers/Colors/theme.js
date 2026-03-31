import { DarkTheme } from '@react-navigation/native';
import * as React from 'react';
import {
    Button,
    MD3LightTheme as DefaultTheme,
} from 'react-native-paper';
import themeColor from "./themeColor.json"

const { schemes, } = themeColor

export const lightTheme = {

    ...DefaultTheme,
    colors: {
        // ...DefaultTheme.colors,
        ...schemes.light

    }
}

export const darkTheme = {
    ...DarkTheme,
    colors: {
        // ...DarkTheme.colors,
        ...schemes.dark
    }
}

// console.log("lightTheme",lightTheme.colors)
// console.log("darkTheme",darkTheme.colors)
