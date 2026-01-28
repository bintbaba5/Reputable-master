import { StatusBar } from "expo-status-bar";
import { Button, StyleSheet, Text, View } from "react-native";
import { useEffect, useState } from "react";
import * as AppleAuthentication from "expo-apple-authentication";
import jwtDecode from "jwt-decode";
import * as SecureStore from "expo-secure-store";

import Sentry from "../../utils/Sentry";

// npx expo install expo-apple-authentication
// npx expo install jwt-decode
// npx expo install expo-secure-store

export default function SignInWithApple({
	navigation,
	domain,
	setUserObj,
	setToken,
	setIsLoggedIn,
	expoPushToken,
}) {
	const [appleUserToken, setAppleUserToken] = useState({});
	const [appleAuthAvailable, setAppleAuthAvailable] = useState(false);

	useEffect(() => {
		const checkAvailable = async () => {
			const isAvailable = await AppleAuthentication.isAvailableAsync();
			setAppleAuthAvailable(isAvailable);

			if (isAvailable) {
				const credentialJson = await SecureStore.getItemAsync(
					"apple-credentials"
				);
				setAppleUserToken(JSON.parse(credentialJson));
			}
		};
		checkAvailable();
	}, []);

	const login = async () => {
		try {
			const credential = await AppleAuthentication.signInAsync({
				requestedScopes: [
					AppleAuthentication.AppleAuthenticationScope.FULL_NAME,
					AppleAuthentication.AppleAuthenticationScope.EMAIL,
				],
			});
			setAppleUserToken(credential);
			SecureStore.setItemAsync("apple-credentials", JSON.stringify(credential));
			if (credential?.user) {
				AppleSignUp();
			}
		} catch (e) {
			console.log(e);
		}
	};

	const AppleSignUp = () => {
		fetch(`${domain}/api/signup_with_apple/`, {
			method: "POST",
			headers: {
				"Content-Type": "application/json",
			},
			body: JSON.stringify(appleUserToken),
		})
			.then((result) => {
				if (result.ok) {
					return result.json();
				} else if (!result.ok) {
					Sentry.Native.captureMessage(
						`Invalid apple credentials, email: ${email}`,
						"warning"
					);
				}
			})

			.then((data) => {
				setUserObj(data);
				setToken(data?.user?.token);
				setIsLoggedIn(true);
				AsyncStorage.setItem("userObj", JSON.stringify(data));
				AsyncStorage.setItem("isLoggedIn", "true");
				Sentry.Native.captureMessage(
					`User logged in successfully, email: ${data?.user?.email} Id: ${data?.user?.id}`,
					"info"
				);

				if (expoPushToken) {
					handleStorePushToken(data);
				}
			});
	};

	const handleStorePushToken = () => {
		fetch(
			`${domain}/api/store_Notification_token/${data?.user?.id}/${expoPushToken}`,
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
	};

	const getAppleAuthContent = () => {
		return (
			<AppleAuthentication.AppleAuthenticationButton
				buttonType={AppleAuthentication.AppleAuthenticationButtonType.SIGN_IN}
				buttonStyle={AppleAuthentication.AppleAuthenticationButtonStyle.BLACK}
				cornerRadius={5}
				style={styles.button}
				onPress={login}
			/>
		);
		// else {
		//   const decoded = jwtDecode(appleUserToken.identityToken);
		//   console.log(decoded);
		//   const current = Date.now() / 1000;
		//   return (
		//     <View>
		//       <Text>{decoded.email}</Text>
		//       <Text>Expired: {(current >= decoded.exp).toString()}</Text>
		//     </View>
		//   );
		// }
	};
	return (
		<View style={styles.container}>
			{appleAuthAvailable ? getAppleAuthContent() : null}
			<StatusBar style="auto" />
		</View>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		alignItems: "center",
		justifyContent: "center",
	},
	button: {
		height: 50,
	},
});
