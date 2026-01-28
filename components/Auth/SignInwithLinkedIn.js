import { Image, StyleSheet, Text, View } from "react-native";
import React, { useState } from "react";
import LinkedInModal from "@gcou/react-native-linkedin";

const SignInwithLinkedIn = ({
	navigation,
	domain,
	setUserObj,
	setToken,
	setIsLoggedIn,
	expoPushToken,
}) => {
	const linkedRef = React.useRef(null);
	const [user, setUser] = useState({ firstName: "", lastName: "", email: "" });
	const [linkedIntoken, setLinkedinToken] = useState({});

	const handleLinkedInData = async (token) => {
		await fetch(
			"https://api.linkedin.com/v2/emailAddress?q=members&projection=(elements*(handle~))",
			{
				method: "GET",
				headers: {
					Host: "api.linkedin.com",
					Connection: "Keep-Alive",
					Authorization: "Bearer " + token,
				},
			}
		)
			.then((response) => response.json())
			.then((json) => {
				const linkedInEmail = Object.values(json?.elements[0]);
				setUser((prevUser) => ({
					...prevUser,
					email: String(linkedInEmail[0].emailAddress),
				}));
			})

			.catch((error) => {
				console.error(error);
			});

		await fetch("https://api.linkedin.com/v2/me", {
			method: "GET",
			headers: {
				Host: "api.linkedin.com",
				Connection: "Keep-Alive",
				Authorization: "Bearer " + token,
			},
		})
			.then((response) => response.json())
			.then((json) => {
				setUser((prevUser) => ({
					...prevUser,
					firstName: json?.firstName?.localized?.en_US,
					lastName: json?.lastName?.localized?.en_US,
				})),
					console.log("user Data ", user);
				signup_with_linkedIn(user);
			});
	};

	function signup_with_linkedIn(user) {
		{
			user?.email
				? fetch(
						`${domain}/api/signup_social_media/${user?.firstName}/${user?.firstName}/${user?.lastName}/${user?.email}/`
				  )
						.then((res) => {
							if (res.ok) {
								return res.json();
							} else if (!res.ok) {
								setError("Invalid request");
							}
						})

						.then((json) => {
							setUserObj(json);
							setToken(String(user?.access_token));
							setIsLoggedIn(true);
							AsyncStorage.setItem("userObj", JSON.stringify(json));
							AsyncStorage.setItem("isLoggedIn", "true");
							Sentry.Native.captureMessage(
								`User logged in with LinkedIn : Email ${user.email}`
							);

							if (expoPushToken) {
								console.log(expoPushToken);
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
						})

						.catch((error) => {})
				: null;
		}
	}
	return (
		<View>
			<LinkedInModal
				ref={linkedRef}
				areaTouchText={{ color: "#fff" }}
				// shouldGetAccessToken={false}
				renderButton={
					<View
						style={{
							backgroundColor: "#0077b5",
							//   width: SIZES.mobileWidth * 0.77,
							height: 50,
							justifyContent: "center",
							alignItems: "center",
							flexDirection: "row",
							borderRadius: 5,
						}}
					>
						<Image
							source={{
								uri: "https://i.stack.imgur.com/mKpeu.png",
							}}
							style={{
								width: "100%",
								height: 50,
								paddingHorizontal: 20,
								resizeMode: "contain",
								// tintColor: "#fff",
							}}
						/>
					</View>
				}
				clientID="86vdl5eil4aao9"
				clientSecret="KBeh58t5Kw51HGQe"
				redirectUri="https://www.linkedin.com/developers/tools/oauth/redirect"
				// permissions={["profile", "email"]}
				authState="DCEeFWf45A53sdfKef424"
				onSuccess={(token) => {
					setLinkedinToken(token);
					if (token?.access_token) {
						handleLinkedInData(token?.access_token);
						console.log(token);
					}
				}}
			/>
		</View>
	);
};

export default SignInwithLinkedIn;

const styles = StyleSheet.create({});
