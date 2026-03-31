import { Dimensions } from "react-native";

const { width, height } = Dimensions.get('window');
const BASE_WIDTH = 375; 

export const rw = (val) => width * (val / BASE_WIDTH);  // responsive width
export const rh = (val) => height * (val / 812);        // responsive height
