import {
	Pressable,
	StatusBar,
	StyleSheet,
	Text,
	TouchableOpacity,
	View,
	Image,
} from "react-native";
import React, { useEffect, useState, Component, useContext } from "react";
import KeyboardAvoidingWrapper from "../KeyboardAvoidingWrapper";
import { Octicons, Ionicons } from "@expo/vector-icons";
import CodeInputField from "./CodeInputField";
// verification Modal
import VerificationModal from "./VerificationModal";
// resend timer
import ResendTimer from "./ResendTimer";
import { Context } from "../globalContext";
import { COLORS, icons, SIZES } from "../../constants";
import { useNavigation } from "@react-navigation/native";
import AsyncStorage from "@react-native-async-storage/async-storage";

const EnterOtp = ({ navigation, route }) => {
	const navigate = useNavigation();
	const { userData, type } = route.params;
	const globalContext = useContext(Context);
	const { domain, expoPushToken, setUserObj, setToken, setIsLoggedIn } =
		globalContext;
	const [user, setUser] = useState(userData);
	const [code, setCode] = useState("");
	const [pinReady, setPinReady] = useState(false);
	// Resend timer
	const [timeLeft, setTimeLeft] = useState(null);
	const [targetTime, setTargetTime] = useState(null);
	const [activeResend, setActiveResend] = useState(false);
	const [resendingEmail, setResendingEmail] = useState(false);
	const [resendStatus, setResendStatus] = useState("Resend");
	// modal
	const [modalVisible, setModalVisible] = useState(false);
	const [verificationSuccessful, setVerificationSuccessful] = useState(false);
	const [requestMesage, setRequestMesage] = useState("");

	// Reset
	const resetPassword = require("../../assets/images/Reset.png");
	const [password, setPassword] = useState("");
	const [confirmPassword, setConfirmPassword] = useState("");
	const [showpassword, setShowpassword] = useState(false);
	const [showConfirmPassword, setShowConfirmPassword] = useState(false);
	const [message, setMessage] = useState("");
	const [showReset, setShowReset] = useState(false);

	const otp = require("../../assets/images/Otp.png");
	let resendTimerInterval;

	const triggerTimer = (targetTimeInSeconds = 60) => {
		setTargetTime(targetTimeInSeconds);
		setActiveResend(false);
		const finalTime = +new Date() + targetTimeInSeconds * 1000;
		resendTimerInterval = setInterval(() => calculateTimeLeft(finalTime), 1000);
	};
	const calculateTimeLeft = (finalTime) => {
		const difference = finalTime - +new Date();
		if (difference >= 0) {
			setTimeLeft(Math.round(difference / 1000));
		} else {
			clearInterval(resendTimerInterval);
			setActiveResend(true);
			setTimeLeft(null);
		}
	};
	useEffect(() => {
		triggerTimer();
		return () => {
			clearInterval(resendTimerInterval);
		};
	}, []);
	const resendEmail = async () => {
		setResendingEmail(true);
		// make request
		let body = JSON.stringify({ email: user?.user?.email });
		fetch(`${domain}/api/forget_password/`, {
			method: "POST",
			headers: {
				"Content-Type": "application/json",
			},
			body: body,
		})
			.then((res) => {
				if (res.ok) {
					return res.json();
				} else {
					setResendStatus("Failed!");
					// alert("Resending verification email failed!");
					// throw res.json();
				}
			})
			.then((json) => {
				if (json) {
					setUser(json);
					console.log("resent complete");
					setResendStatus("Sent");
				}
			})
			.catch((error) => {
				console.log(error);
			});

		setResendingEmail(false);
		// hold on message
		setTimeout(() => {
			setResendStatus("Resend");
			setActiveResend(false);
			triggerTimer();
		}, 5000);
	};
	// Verification button
	const [Verifying, setVerifying] = useState(false);
	const MAX_CODE_LENGTH = 4;

	function renderOTP() {
		return (
			<View
				style={{
					flex: 1,
					paddingTop: 30,
					backgroundColor: COLORS.white,
					alignItems: "center",
				}}
			>
				<View
					style={{
						flex: 1,
						justifyContent: "center",
						padding: 20,
						width: "100%",
						backgroundColor: COLORS.white,
					}}
				>
					<View
						style={{
							height: 280,
							// backgroundColor: COLORS.lightgreen,
							// borderRadius: 140,
							// justifyContent: "center",
							// alignItems: "center",
						}}
					>
						<StatusBar style="dark" />
						{/* <Octicons name="lock" size={140} color={COLORS.primary} /> */}
						<Image
							source={otp}
							style={{ height: 280, width: "100%" }}
							resizeMode="contain"
						/>
						<Pressable
							style={{ position: "absolute", top: 0, left: 5 }}
							onPress={() => navigation.goBack()}
						>
							<Ionicons name="arrow-back-circle-outline" size={30} />
						</Pressable>
					</View>
				</View>
				{/* Bottom Component */}
				<View
					style={{
						flex: 1,
						alignItems: "center",
						padding: 25,
						backgroundColor: COLORS.primary,
						width: "100%",
						borderTopLeftRadius: 20,
						borderTopRightRadius: 20,
					}}
				>
					<View
						style={{
							flex: 1,

							justifyContent: "space-around",
							padding: 20,
							// backgroundColor: "red",
						}}
					>
						<Text
							style={{
								fontSize: 30,
								textAlign: "center",
								fontWeight: "bold",
								color: COLORS.white,
								padding: 10,
							}}
						>
							Account Verification
						</Text>
						<Text
							style={{
								color: COLORS.white,
								fontSize: 15,
								textAlign: "center",
							}}
						>
							Please enter the 4-digit code sent to
							<Text style={{ fontWeight: "bold", fontStyle: "italic" }}>
								{" "}
								{user?.user?.email}
							</Text>
						</Text>
						<CodeInputField
							setPinReady={setPinReady}
							code={code}
							setCode={setCode}
							maxLength={MAX_CODE_LENGTH}
						/>
						{!Verifying && !pinReady && (
							<TouchableOpacity
								disabled={true}
								style={{
									padding: 15,
									backgroundColor: COLORS.darkgray,
									justifyContent: "center",
									alignItems: "center",
									borderRadius: 5,
									marginVertical: 5,
									height: 60,
									flexDirection: "row",
								}}
								// onPress={submitOTPVerification}
							>
								<Text style={{ color: COLORS.white, fontSize: 16 }}>
									Verify
								</Text>
								<Ionicons
									name="checkmark-circle"
									size={25}
									color={COLORS.white}
								/>
							</TouchableOpacity>
						)}
						{!Verifying && pinReady && (
							<TouchableOpacity
								style={{
									padding: 15,
									backgroundColor: COLORS.white,
									justifyContent: "center",
									alignItems: "center",
									borderRadius: 5,
									marginVertical: 5,
									height: 60,
									flexDirection: "row",
								}}
								onPress={submitOTPVerification}
							>
								<Text style={{ color: COLORS.black, fontSize: 16 }}>
									Verify
								</Text>
								<Ionicons
									name="checkmark-circle"
									size={25}
									color={COLORS.black}
								/>
							</TouchableOpacity>
						)}
						{Verifying && (
							<TouchableOpacity
								style={{
									backgroundColor: COLORS.black,
									flexDirection: "row",
								}}
							>
								<ActivityIndicator size={"large"} color={COLORS.white} />
							</TouchableOpacity>
						)}
						<ResendTimer
							activeResend={activeResend}
							resendingEmail={resendingEmail}
							resendStatus={resendStatus}
							timeLeft={timeLeft}
							targetTime={targetTime}
							resendEmail={resendEmail}
						/>
					</View>
					{/* {verificationSuccessful ? (
						<VerificationModal
							successful={verificationSuccessful}
							setModalVisible={setModalVisible}
							modalVisible={modalVisible}
							requestMessage={requestMesage}
							persistLoginAfterOTPVerification={
								persistLoginAfterOTPVerification
							}
							navigation={navigation}
							email={user?.user?.email}
						/>
					) : null} */}
				</View>
			</View>
		);
	}

	function navigateTOHome() {
		setUserObj(userData);
		setToken(userData?.user?.token);
		setIsLoggedIn(true);
		AsyncStorage.setItem("userObj", JSON.stringify(userData));
		AsyncStorage.setItem("isLoggedIn", "true");

		if (expoPushToken) {
			console.log(expoPushToken);
			fetch(
				`${domain}/api/store_Notification_token/${userData?.user?.id}/${expoPushToken}`,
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
	}

	const submitOTPVerification = async () => {
		// make request
		try {
			setVerifying(true);
			// post check verification {}
			// setVerificationSuccessful(true);
			let body = JSON.stringify({ OTP: Number(code) });

			console.log(userData.user.id);
			fetch(`${domain}/api/check_otp/${userData.user.id}/`, {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
				},
				body: body,
			})
				.then((res) => {
					if (res.ok) {
						return res.json();
					} else {
						console.log("OTP failed");
						return res.json();
					}
				})
				.then((json) => {
					setVerificationSuccessful(json?.Verified);
					if (json?.Verified) {
						console.log("verified");
						console.log(type);
						// if (type === "forgot") {
						// 	navigateTOReset();
						// }
						// if (type === "signup") {
						// 	navigateTOHome();
						// }
						{
							type === "signup"
								? navigateTOHome()
								: navigation.navigate("ResetPassword", {
										email: userData?.user?.email,
								  });
						}

						// setVerificationSuccessful(true);
					} else {
						console.log("Not verified");
						// setVerificationSuccessful(false);
						// setRequestMesage(data.message);
					}

					console.log(json);

					// navigation.navigate("Login");
				})
				.catch((error) => {
					console.log(error);
				});
			// if (user.otp === code) {
			// navigation.navigate("ResetPassword", { email: user?.user?.email });
			// setVerificationSuccessful(true);
			// } else {
			// setVerificationSuccessful(false);
			// setRequestMesage(data.message);
			// 	// move on
			// }

			setModalVisible(true);
			setVerifying(false);
		} catch (error) {
			setRequestMesage(error.message);
			// setVerificationSuccessful(false);
			setModalVisible(true);
			setVerifying(false);
		}
	};

	// persisting Login after verification
	const persistLoginAfterOTPVerification = async () => {};
	return <KeyboardAvoidingWrapper>{renderOTP()}</KeyboardAvoidingWrapper>;
};

export default EnterOtp;

const styles = StyleSheet.create({
	textInput: {
		borderBottomColor: COLORS.lightGray,
		borderWidth: 1,
		borderTopWidth: 0,
		borderLeftWidth: 0,
		borderRightWidth: 0,
		color: COLORS.white,
		fontSize: 16,
		// fontFamily: Fonts.type.NotoSansMedium,
		height: 40,
	},
});
