import React, { useContext, useState, useEffect, useRef } from "react";
import { StatusBar } from "expo-status-bar";
import {
	View,
	StyleSheet,
	Text,
	Animated,
	Button,
	LogBox,
	Image,
	TouchableOpacity,
	Platform,
} from "react-native";
import { Formik } from "formik";
import { Octicons, Ionicons, Fontisto } from "@expo/vector-icons";
import LottieView from "lottie-react-native";
import {
	StyledContainer,
	InnerContainer,
	PageLogo,
	PageTitle,
	SubTitle,
	StyledFormArea,
	LeftIcon,
	RightIcon,
	StyledInputLabel,
	StyledTextInput,
	ButtonText,
	colors,
	StyledButton,
	MsgBox,
	Line,
	ExtraText,
	ExtraView,
	TextLink,
	TextLinkContent,
} from "./../components/styles";
import KeyboardAvoidWrapper from "../components/KeyboardAvoidingWrapper";
import { Context } from "./../components/globalContext";
import AnimationLoader from "../components/AnimationLoader";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { COLORS, SIZES } from "../constants";
import { useNavigation } from "@react-navigation/native";
import { validateEmail } from "../utils/utils";
import Sentry from "../utils/Sentry";
import LinkedInModal from "@gcou/react-native-linkedin";
import SignInWithApple from "../components/Auth/SignInWithApple";
import SignInwithLinkedIn from "../components/Auth/SignInwithLinkedIn";
const { brand, darklight, primary } = colors;

const Login = ({ route, props }) => {
	const linkedRef = React.useRef(null);
	const navigation = useNavigation();
	const globalContext = useContext(Context);
	const [hidePassword, setHidePassword] = useState(true);
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const {
		setIsLoggedIn,
		domain,
		setUserObj,
		setToken,
		expoPushToken,
		message,
	} = globalContext;

	const [error, setError] = useState();
	const [isLoaded, setIsLoaded] = useState(false);
	const [appleUserToken, setAppleUserToken] = useState();

	useEffect(() => {
		if (message) {
			setError(message);
		}
	});

	const handleLogin = () => {
		setError("");
		console.log(`email: ${email} password: ${password}`);

		let body = JSON.stringify({
			username: email.toLowerCase(),
			password: password,
		});
		validateEmail(email, setError);
		fetch(`${domain}/api/login-user/`, {
			method: "POST",
			headers: {
				"Content-Type": "application/json",
			},
			body: body,
		})
			.then((result) => {
				if (result.ok) {
					return result.json();
				} else if (!result.ok) {
					setError("Invalid Credentials");
					Sentry.Native.captureMessage(
						`Invalid credentials, email: ${email}`,
						"warning"
					);
				}
			})

			.then((json) => {
				if (json.detail?.is_email_verified) {
					setUserObj(json);
					setToken(json?.user?.token);
					setIsLoggedIn(true);
					AsyncStorage.setItem("userObj", JSON.stringify(json));
					AsyncStorage.setItem("isLoggedIn", "true");
					Sentry.Native.captureMessage(
						`User logged in successfully, email: ${json?.user?.email} Id: ${json?.user?.id}`,
						"info"
					);

					if (expoPushToken) {
						fetch(
							`${domain}/api/store_Notification_token/${json?.user?.id}/${expoPushToken}`,
							{
								method: "GET",
							}
						)
							.then((res) => {
								if (res.ok) {
									return res.json();
								}
							})
							.then((json) => {
								AsyncStorage.setItem("NotificationPermission", `${true}`);
								console.log("Notification Token stored");

								navigation.navigate("TabNavigator");
							})
							.catch((error) => {
								console.log(error);
							});
					}
				} else {
					setError("Please verify Your Email Address");
					Sentry.Native.captureMessage(
						`Email address is not verified: Email : ${email}`,
						"warning"
					);
				}
			})

			.catch((error) => {
				Sentry.Native.captureException(error);
				console.log(error);
			});
	};

	useEffect(() => {
		// handleLogin();
		retrieveUsernameData();
		setTimeout(() => {
			setIsLoaded(true);
		}, 4000);
	}, []);

	const storeUsernameData = async () => {
		try {
			await AsyncStorage.setItem("user", email);
		} catch (error) {
			// Error saving data
		}
	};

	const retrieveUsernameData = async () => {
		try {
			const value = await AsyncStorage.getItem("user");
			if (value !== null) {
				setEmail(value);
				console.log(value);
			}
		} catch (error) {
			// Error retrieving data
		}
	};

	useEffect(() => {
		if (email !== null) {
			storeUsernameData();
		}
	});

	useEffect(() => {
		LogBox.ignoreLogs([
			"Failed prop type: The prop `clientID` is marked as required in `SignIn`, but its value is `undefined`.",
		]);
	}, []);

	return (
		<>
			{!isLoaded ? (
				// {localLogin()}
				<LottieView source={require("./../assets/survey.json")} autoPlay loop />
			) : (
				// </View>

				<KeyboardAvoidWrapper>
					<StyledContainer>
						{/* Change Style of Status */}
						<StatusBar barStyle="light-content" backgroundColor="#197f7f" />
						<InnerContainer>
							{/* Headers of Login Screen */}
							<Image
								source={require("./../assets/AppIcon.png")}
								resizeMode="cover"
								style={{ height: 220, width: 250 }}
							/>

							<PageTitle>Reputable</PageTitle>
							<SubTitle>Account login</SubTitle>

							{/* Use Formik to Build Forms */}
							<Formik
								initialValues={{ email: "", password: "" }}
								onSubmit={(values) => {
									console.log(values);
									// navigation.navigate("Welcome");
								}}
							>
								{({ handleChange, handleBlur, handleSubmit, values }) => (
									<StyledFormArea>
										{/* Email Address Text Input */}
										<MyTextInput
											label="Email Address"
											icon="mail"
											placeholder="test@gmail.com"
											placeholderTextColor={darklight}
											onChangeText={(text) => setEmail(text)}
											onBlur={handleBlur("email")}
											value={email}
											keyboardType="email-address"
										/>

										{/* Password Input */}
										<MyTextInput
											label="Password"
											icon="lock"
											placeholder=""
											placeholderTextColor={darklight}
											onChangeText={(text) => setPassword(text)}
											onBlur={handleBlur("password")}
											value={password}
											secureTextEntry={hidePassword}
											isPassword={true}
											hidePassword={hidePassword}
											setHidePassword={setHidePassword}
										/>

										{/* MessageBox for Success/Error Messages */}
										<Animated.View animation="fadeInLeft" duration={500}>
											<MsgBox>{error}</MsgBox>
										</Animated.View>

										{/* Forgot Password */}
										<TouchableOpacity
											// style={{ paddingBottom: 60 }}
											onPress={() => navigation.navigate("ForgotPassword")}
										>
											<TextLinkContent>Forget password?</TextLinkContent>
										</TouchableOpacity>

										{/* Login Button onPress send the data to Backend */}
										<TouchableOpacity
											style={{
												padding: 15,
												backgroundColor: COLORS.white,
												justifyContent: "center",
												alignItems: "center",
												borderRadius: 5,
												marginVertical: 5,
												height: 60,
											}}
											onPress={() => handleLogin()}
										>
											<Text style={{ color: COLORS.primary, fontSize: 20 }}>
												Login
											</Text>
										</TouchableOpacity>

										<Line />

										<SignInWithApple
											navigation={navigation}
											domain={domain}
											setUserObj={setUserObj}
											setToken={setToken}
											setIsLoggedIn={setIsLoggedIn}
											expoPushToken={expoPushToken}
										/>
										<SignInwithLinkedIn
											navigation={navigation}
											domain={domain}
											setUserObj={setUserObj}
											setToken={setToken}
											setIsLoggedIn={setIsLoggedIn}
											expoPushToken={expoPushToken}
										/>
										{/* Facebook Signin Button */}

										{/* Check If User have an Account */}
										<ExtraView>
											<ExtraText>Don't have an account already?</ExtraText>

											<TextLink onPress={() => navigation.navigate("Signup")}>
												<TextLinkContent>Signup</TextLinkContent>
											</TextLink>
										</ExtraView>
									</StyledFormArea>
								)}
							</Formik>
						</InnerContainer>
					</StyledContainer>
				</KeyboardAvoidWrapper>
			)}
		</>
	);
};
// Styles to create Icons and show Password Style
const MyTextInput = ({
	label,
	icon,
	isPassword,
	hidePassword,
	setHidePassword,
	...props
}) => {
	return (
		<View>
			<LeftIcon>
				<Octicons name={icon} size={30} color={COLORS.primary} />
			</LeftIcon>
			<StyledInputLabel>{label}</StyledInputLabel>
			<StyledTextInput {...props} />
			{isPassword && (
				<RightIcon onPress={() => setHidePassword(!hidePassword)}>
					<Ionicons
						name={hidePassword ? "md-eye-off" : "md-eye"}
						size={30}
						color={darklight}
					/>
				</RightIcon>
			)}
		</View>
	);
};

export default Login;
const SIZE = 100.0;

const styles = StyleSheet.create({});
