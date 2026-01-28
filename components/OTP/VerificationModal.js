import { Modal, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import React from "react";
import { StatusBar } from "expo-status-bar";
import { COLORS } from "../../constants";
import { Octicons, Ionicons } from "@expo/vector-icons";

const VerificationModal = ({
	modalVisible,
	setModalVisible,
	successful,
	requestMessage,
	persistLoginAfterOTPVerification,
	navigation,
	email,
}) => {
	const buttonHandler = () => {
		if (successful) {
			persistLoginAfterOTPVerification();
			// navigation.navigate("ResetPassword", { email: email });
		}
		setModalVisible(false);
	};
	return (
		<Modal animationType="slide" visible={modalVisible} transparent={true}>
			<View
				style={{
					flex: 1,
					padding: 25,
					paddingTop: 60,
					height: "100%",
					justifyContent: "center",
					alignItems: "center",
					backgroundColor: "rgba(0, 0, 0, 0.7)",
				}}
			>
				{
					!successful ? (
						<FailContent
							buttonHandler={buttonHandler}
							errorMsg={requestMessage}
						/>
					) : (
						setModalVisible(false)
					)
					// <SuccessContent buttonHandler={buttonHandler} />
				}
			</View>
		</Modal>
	);
};

const SuccessContent = ({ buttonHandler }) => {
	return (
		<View
			style={{
				margin: 200,
				backgroundColor: COLORS.white,
				borderRadius: 20,
				padding: 35,
				alignItems: "center",
				elevation: 5,
				shadowColor: COLORS.black,
				shadowOffset: 0,
				shadowOpacity: 0.25,
				shadowRadius: 4,
				width: "100%",
			}}
		>
			<StatusBar style="dark" />
			<Ionicons name="checkmark-circle" size={100} color={COLORS.primary} />

			<Text
				style={{
					fontSize: 30,
					textAlign: "center",
					fontWeight: "bold",
					color: COLORS.black,
					padding: 10,
				}}
			>
				Verified
			</Text>
			<Text
				style={{
					justifyContent: "center",
					alignContent: "center",
					color: COLORS.darkgray,
					fontSize: 15,
				}}
			>
				Yay! You have successfully Verified your account
			</Text>
			<TouchableOpacity
				style={{
					padding: 15,
					backgroundColor: COLORS.primary,
					justifyContent: "center",
					alignItems: "center",
					borderRadius: 5,
					marginVertical: 5,
					height: 60,
					flexDirection: "row",
				}}
				onPress={buttonHandler}
			>
				<Text style={{ color: COLORS.white, fontSize: 16 }}>Continue </Text>
				<Ionicons name="arrow-forward-circle" size={25} color={COLORS.white} />
			</TouchableOpacity>
		</View>
	);
};

const FailContent = ({ errorMsg, buttonHandler }) => {
	return (
		<View
			style={{
				margin: 200,
				backgroundColor: COLORS.white,
				borderRadius: 20,
				padding: 35,
				alignItems: "center",
				elevation: 5,
				shadowColor: COLORS.black,
				shadowOffset: 0,
				shadowOpacity: 0.25,
				shadowRadius: 4,
				width: "100%",
			}}
		>
			<StatusBar style="dark" />
			<Ionicons name="close-circle" size={100} color={COLORS.red} />

			<Text
				style={{
					fontSize: 30,
					textAlign: "center",
					fontWeight: "bold",
					color: COLORS.black,
					padding: 10,
				}}
			>
				Failed
			</Text>
			<Text
				style={{
					justifyContent: "center",
					alignContent: "center",
					color: COLORS.darkgray,
					fontSize: 15,
				}}
			>
				{`Oops! Account verification failed. ${errorMsg}`}
			</Text>
			<TouchableOpacity
				style={{
					padding: 15,
					backgroundColor: COLORS.red,
					justifyContent: "center",
					alignItems: "center",
					borderRadius: 5,
					marginVertical: 5,
					height: 60,
					flexDirection: "row",
				}}
				onPress={buttonHandler}
			>
				<Text style={{ color: COLORS.white, fontSize: 16 }}>Try again </Text>
				<Ionicons name="arrow-redo-circle" size={25} color={COLORS.white} />
			</TouchableOpacity>
		</View>
	);
};

export default VerificationModal;

const styles = StyleSheet.create({});
