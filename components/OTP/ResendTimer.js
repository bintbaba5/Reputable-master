import {
	ActivityIndicator,
	StyleSheet,
	Text,
	TouchableOpacity,
	View,
} from "react-native";
import React from "react";
import { COLORS } from "../../constants";

const ResendTimer = ({
	activeResend,
	resendEmail,
	resendingEmail,
	resendStatus,
	targetTime,
	timeLeft,
}) => {
	return (
		<View>
			<View
				style={{
					flexDirection: "row",
					padding: 10,
					justifyContent: "center",
					alignItems: "center",
				}}
			>
				<Text style={{ color: COLORS.white, fontSize: 16 }}>
					Didn't receive the email?{" "}
				</Text>
				{!resendingEmail && (
					<TouchableOpacity
						style={{
							justifyContent: "center",
							alignItems: "center",
							opacity: !activeResend && 0.5,
						}}
						disabled={!activeResend}
						onPress={resendEmail}
					>
						<Text
							style={{
								color: COLORS.white,
								fontSize: 15,
								textDecorationLine: "underline",
							}}
						>
							{resendStatus}
						</Text>
					</TouchableOpacity>
				)}

				{resendingEmail && (
					<TouchableOpacity
						style={{
							justifyContent: "center",
							alignItems: "center",
							opacity: !activeResend && 0.5,
						}}
						disabled
					>
						<Text
							style={{
								color: COLORS.white,
								fontSize: 15,
								textDecorationLine: "underline",
							}}
						>
							<ActivityIndicator color={COLORS.white} />
						</Text>
					</TouchableOpacity>
				)}
			</View>
			<Text style={{ color: COLORS.white, fontSize: 16, textAlign: "center" }}>
				in{" "}
				<Text style={{ color: COLORS.white, fontSize: 13 }}>
					{`${timeLeft || targetTime}`}
				</Text>{" "}
				second(s)
			</Text>
		</View>
	);
};

export default ResendTimer;

const styles = StyleSheet.create({});
