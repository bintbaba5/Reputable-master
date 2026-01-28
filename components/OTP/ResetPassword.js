import React, { useState, useContext } from "react";
import {
	Text,
	View,
	Pressable,
	StyleSheet,
	TextInput,
	Image,
	SafeAreaView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Context } from "../globalContext";
import { COLORS, icons, SIZES } from "../../constants";

import KeyboardAvoidingWrapper from "../KeyboardAvoidingWrapper";
import { TouchableOpacity } from "react-native";
import { useNavigation } from "@react-navigation/native";
const ResetPassword = ({ route }) => {
	const navigation = useNavigation();
	const { email } = route.params;
	const resetPassword = require("../../assets/images/Reset.png");
	const globalContext = useContext(Context);
	const { domain } = globalContext;
	const [password, setPassword] = useState("");
	const [confirmPassword, setConfirmPassword] = useState("");
	const [showpassword, setShowpassword] = useState(false);
	const [showConfirmPassword, setShowConfirmPassword] = useState(false);
	const [message, setMessage] = useState("");

	const handleChange = () => {
		if (password === confirmPassword) {
			console.log("Password Matched");
			if (password.length >= 6) {
				let body = JSON.stringify({ email: email, password: password });
				fetch(`${domain}/api/reset_password/`, {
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
							setMessage("Reset Failed");
							// throw res.json();
						}
					})
					.then((json) => {
						if (json) {
							console.log(json);
							setMessage("");

							navigation.navigate("Login");
						}
					})
					.catch((error) => {
						console.log(error);
					});
			} else {
				setMessage("Password length must be minimum 6 characters");
			}
		} else {
			setMessage("Password don't match");
		}
		// navigation.navigate("Login");
	};

	function renderNavBar() {
		return (
			<View
				style={{
					flexDirection: "row",
					paddingTop: 30,
					justifyContent: "space-between",
					alignItems: "flex-end",
					paddingHorizontal: SIZES.padding,
					backgroundColor: COLORS.white,
				}}
			>
				<TouchableOpacity
					style={{ justifyContent: "center", width: 50 }}
					onPress={() => navigation.goBack()}
				>
					<Image
						source={icons.back_arrow}
						style={{
							width: 30,
							height: 17,
							tintColor: COLORS.black,
						}}
					/>
				</TouchableOpacity>
				<TouchableOpacity></TouchableOpacity>
			</View>
		);
	}

	function renderButton() {
		return (
			<View style={{ marginTop: 30 }}>
				<Pressable
					style={{ backgroundColor: COLORS.white, borderRadius: 20 }}
					onPress={handleChange}
				>
					<Text
						style={{
							textAlign: "center",
							fontSize: 16,
							// fontFamily: Fonts.type.NotoSansBlack,
							color: COLORS.black,
							paddingVertical: 10,
						}}
					>
						Change
					</Text>
				</Pressable>
			</View>
		);
	}
	function renderMessage() {
		return (
			<>
				{message ? (
					<View style={{ flexDirection: "row" }}>
						<Ionicons
							name="alert-circle-outline"
							size={20}
							color={COLORS.peach}
						/>
						<Text style={{ color: COLORS.peach, fontSize: 16 }}>{message}</Text>
					</View>
				) : null}
			</>
		);
	}

	function renderInput() {
		return (
			<View
				style={{
					flexDirection: "column",
					justifyContent: "space-around",
				}}
			>
				<View
					style={{
						flexDirection: "row",
						justifyContent: "space-between",
					}}
				>
					<View
						style={{
							alignSelf: "center",
							width: "10%",
						}}
					>
						<Ionicons
							name="lock-closed-outline"
							size={20}
							color={COLORS.white}
						/>
					</View>
					<View
						style={{
							flexDirection: "row",
							justifyContent: "space-between",
						}}
					>
						<View style={{ width: "90%" }}>
							<TextInput
								style={styles.textInput}
								placeholder={"New Password"}
								placeholderTextColor={COLORS.white}
								secureTextEntry={!showpassword}
								value={password}
								onChangeText={(text) => setPassword(text)}
							/>
						</View>
						<TouchableOpacity
							style={{
								alignSelf: "center",
								width: "10%",
								position: "relative",
								right: 30,
								zIndex: 10,
							}}
							onPress={() => setShowpassword(!showpassword)}
						>
							<Ionicons
								name={showpassword ? "eye" : "eye-off"}
								size={25}
								color={COLORS.white}
							/>
						</TouchableOpacity>
					</View>
				</View>
				<View
					style={{
						marginTop: 30,
						flexDirection: "row",
						justifyContent: "space-between",
					}}
				>
					<View
						style={{
							alignSelf: "center",
							width: "10%",
						}}
					>
						<Ionicons
							name="lock-closed-outline"
							size={20}
							color={COLORS.white}
						/>
					</View>
					<View
						style={{
							flexDirection: "row",
							justifyContent: "space-between",
						}}
					>
						<View style={{ width: "90%" }}>
							<TextInput
								style={styles.textInput}
								placeholder={"Confirm Password"}
								placeholderTextColor={COLORS.white}
								secureTextEntry={!showConfirmPassword}
								value={confirmPassword}
								onChangeText={(text) => setConfirmPassword(text)}
							/>
						</View>
						<TouchableOpacity
							style={{
								alignSelf: "center",
								width: "10%",
								position: "relative",
								right: 30,
								zIndex: 10,
							}}
							onPress={() => {
								setShowConfirmPassword(!showConfirmPassword);
							}}
						>
							<Ionicons
								name={showConfirmPassword ? "eye" : "eye-off"}
								size={25}
								color={COLORS.white}
							/>
						</TouchableOpacity>
					</View>
				</View>
			</View>
		);
	}

	return (
		<KeyboardAvoidingWrapper>
			<View style={{ flex: 1, backgroundColor: COLORS.white }}>
				{renderNavBar()}

				<View style={{}}>
					<View style={{ alignSelf: "center" }}>
						<Image
							source={resetPassword}
							style={{ width: 400, height: 300, backgroundColor: "white" }}
							resizeMode="cover"
						/>
					</View>
					<View
						style={{
							paddingHorizontal: 20,
							// marginTop: 50,
							height: 550,
							backgroundColor: COLORS.primary,
							borderTopLeftRadius: 20,
							borderTopRightRadius: 20,
						}}
					>
						<View style={{ position: "relative", bottom: 0 }}>
							<Text style={{ color: "#fff", fontSize: 40 }}>
								Reset Password
							</Text>
						</View>
						{renderInput()}

						{renderMessage()}

						{renderButton()}
					</View>
				</View>
			</View>
		</KeyboardAvoidingWrapper>
	);
};

export default ResetPassword;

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
