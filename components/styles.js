import styled from "styled-components";
import { View, Text, Image, TextInput, TouchableOpacity } from "react-native";
import constants from "expo-constants";

const statusBarHeight = constants.statusBarHeight;
// colors
export const colors = {
  primary: "#ffffff",
  secondary: "#E5E7E8",
  tertiary: "#1F2937",
  darklight: "#9ca3af",
  brand: "#6D28D9",
  green: "#548CFF",
  red: "#ffd60a",
  blue: "#2b39ef",
  linkedin: "#0a66c2",
  catagory: "#197f7f",
};

const {
  catagory,
  primary,
  secondary,
  tertiary,
  darklight,
  green,
  red,
  brand,
  blue,
  linkedin,
} = colors;

export const StyledContainer = styled.View`
  flex: 1;
  padding: 25px;
  padding-top: ${statusBarHeight + 30}px;
  background-color: ${catagory};
  height: 100%;
`;
export const StyledCatagoryContainer = styled.View`
  flex: 1;
  padding: 25px;
  padding-top: ${statusBarHeight + 30}px;
  background-color: ${catagory};
  height: 100%;
`;
export const InnerContainer = styled.View`
  flex: 1;
  width: 100%;
  align-items: center;
`;

export const WelcomeContainer = styled(InnerContainer)`
  padding: 25px;
  padding-top: 10px;
  justify-content: center;
`;

export const PageLogo = styled.Image`
  width: 250px;
  height: 220px;
`;

export const Avatar = styled.Image`
  width: 100px;
  height: 100px;
  margin: auto;
  border-radius: 50px;
  border-width: 2px;
  border-color: ${secondary};
  margin-bottom: 10px;
  margin-top: 10px;
`;

export const WelcomeImage = styled.Image`
  height: 50%;
  width: 90%;
`;

export const PageTitle = styled.Text`
  font-size: 30px;
  text-align: center;
  font-weight: bold;
  color: ${primary};
  padding: 10px;

  ${(props) =>
    props.welcome &&
    `
        font-size: 35px;
    `}
`;

export const SubTitle = styled.Text`
  font-size: 18px;
  margin-bottom: 20px;
  letter-spacing: 1px;
  font-weight: bold;
  color: ${primary};

  ${(props) =>
    props.welcome &&
    `
        margin-bottom: 5px;
        font-weight: normal;
    `}
`;

export const StyledFormArea = styled.View`
  width: 90%;
`;

export const StyledTextInput = styled.TextInput`
  background-color: ${secondary};
  padding: 15px;
  padding-left: 55px;
  padding-right: 55px;
  border-radius: 5px;
  font-size: 16px;
  height: 60px;
  margin-vertical: 3px;
  margin-bottom: 10px;
  color: ${tertiary};
`;

export const StyledInputLabel = styled.Text`
  color: ${primary};
  font-size: 13px;
  text-align: left;
`;

export const LeftIcon = styled.View`
  left: 15px;
  top: 38px;
  position: absolute;
  z-index: 1;
`;

export const RightIcon = styled.TouchableOpacity`
  right: 15px;
  top: 38px;
  position: absolute;
  z-index: 1;
`;

export const StyledButton = styled.TouchableOpacity`
  padding: 15px;
  background-color: ${brand};
  justify-content: center;
  align-items: center;
  border-radius: 5px;
  margin-vertical: 5px;
  height: 60px;

  ${(props) =>
    props.facebook == true &&
    `
        background-color: ${blue};
        flex-direction: row;
        justify-content: center;
    `}
  ${(props) =>
    props.linkedin == true &&
    `
        background-color: ${linkedin};
        flex-direction: row;
        justify-content: center;
    `}
`;

export const ButtonText = styled.Text`
  color: ${primary};
  font-size: 16px;

  ${(props) =>
    props.facebook == true &&
    `
        padding: 25px;
    `}
`;

export const MsgBox = styled.Text`
  text-align: center;
  font-size: 18px;
  color: ${red};
`;

export const Line = styled.View`
  height: 1px;
  width: 100%;
  background-color: ${darklight};
  margin-vertical: 10px;
`;

export const ExtraView = styled.View`
  justify-content: center;
  flex-direction: row;
  align-items: center;
  padding: 10px;
`;

export const ExtraText = styled.Text`
  justify-content: center;
  align-content: center;
  color: ${secondary};
  font-size: 15px;
`;

export const TextLink = styled.TouchableOpacity`
  justify-content: center;
  align-items: center;
`;

export const TextLinkContent = styled.Text`
  color: ${primary};
  font-size: 15px;
`;

export const StyledTextSurvey = styled.Text`
  background-color: ${secondary};
  padding: 15px;

  border-radius: 5px;
  font-size: 24px;

  margin-vertical: 3px;
  margin-bottom: 10px;
  color: ${tertiary};
`;

export const StyledSurveyButton = styled.TouchableOpacity`
  padding: 15px;
  background-color: tomato;
  justify-content: center;
  align-items: center;
  border-radius: 5px;
  margin-vertical: 5px;
  height: 60px;
`;
export const StyledLogoutButton = styled.TouchableOpacity`
  padding: 15px;
  background-color: #3c1278;
  justify-content: center;
  align-items: center;
  border-radius: 5px;
  margin-vertical: 5px;
  height: 60px;
`;
