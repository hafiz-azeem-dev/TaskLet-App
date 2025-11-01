import { Dimensions } from "react-native";

const windowWidth = Dimensions.get("window").width;
const windowHeight = Dimensions.get("window").height;

const heightPercentage = (value: number) => {
  return (windowHeight / 100) * value;
};
const widthPercentage = (value: number) => {
  return (windowWidth / 100) * value;
};

export { windowHeight, windowWidth, heightPercentage, widthPercentage };