import * as React from "react";
import { useContext, useState, useEffect } from "react";
import {
	View,
	FlatList,
	Text,
	SafeAreaView,
	StyleSheet,
	Share,
	Modal,
	TouchableOpacity,
	StatusBar,
	Image,
	ScrollView,
} from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";
import { Context } from "./../components/globalContext";
import {
	Avatar,
	Title,
	Caption,
	TouchableRipple,
	TextInput,
	Button,
} from "react-native-paper";
// import Share from "react-native-share";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";
import { COLORS, SIZES, icons } from "../constants";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Line } from "../components/styles";
import * as SecureStore from "expo-secure-store";
import Sentry from "../utils/Sentry";
function ProfileScreen({ navigation, route }) {
	const globalContext = useContext(Context);
	const { domain, userObj, setUserObj, expoPushToken, setIsLoggedIn } =
		globalContext;
	const [showWishlistModal, setShowWishlistModal] = useState(false);
	const [description, setDescription] = useState("");
	const [error, setError] = useState("");

	const logout = async () => {
		// setUserObj("");
		// setIsLoggedIn(false);
		await AsyncStorage.setItem("userObj", "");
		await AsyncStorage.setItem("isLoggedIn", "false");
		fetch(
			`${domain}/api/remove_Notification_token/${userObj?.user?.id}/${expoPushToken}`,
			{
				method: "GET",
			}
		)
			.then((res) => {
				if (res.ok) {
					return res.json();
				}
			})
			.then(async (json) => {
				setUserObj("");
				setIsLoggedIn(false);
				Sentry.Native.setUser(null);
				console.log("Token removed");
				// navigation.navigate("Login");
			})
			.catch((error) => {
				console.log(error), Sentry.Native.captureException(error);
			});
		try {
			await AsyncStorage.removeItem("userInfo");
			await SecureStore.deleteItemAsync("apple-credentials");
		} catch (e) {
			// remove error
		}

		console.log("logout Done.");
	};

	// share function called from Tell Your Freinds
	const onshare = async () => {
		const uri =
			" https://expo.dev/artifacts/529744c2-88ec-44bd-9a0d-f4f9d4825b3c";
		Share.share({
			message: `Reputable mobile app is now available on the App Store and Google Play! This app includes questionnaire, result summary, and result analysis. `,
			title: "Reputable",
			url: uri,
		});
	};

	const wishlist = () => {
		{
			showWishlistModal
				? setShowWishlistModal(false)
				: setShowWishlistModal(true);
		}
		setError("");
		setDescription("");
	};

	const handleWishlist = () => {
		console.log(description);
		if (description != "") {
			setError("");
			let body = JSON.stringify({
				user: userObj?.user?.id,
				description: description,
			});
			console.log("wishlist func");
			fetch(`${domain}/api/wishlist/`, {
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
						setError("Sorry try again later");
						throw res.json();
					}
				})
				.then((json) => {
					setDescription("");
					wishlist();
				})
				.catch((error) => {
					console.log(error);
				});
		} else {
			setError("Empty description cannot be submitted");
		}
		// console.log(error);
	};

	function renderUpdateProfile() {
		return (
			<>
				<Button
					style={{
						// width: 80,
						// height: 12,
						borderColor: COLORS.white,
						borderWidth: 2,
						borderRadius: 5,
						backgroundColor: COLORS.white,
					}}
					onPress={() => {
						navigation.navigate("EditProfile");
					}}
				>
					<Text style={{ maxWidth: "80%", color: COLORS.black }}>
						Edit profile
					</Text>
				</Button>
			</>
		);
	}

	function WishlistModalView() {
		return (
			<Modal
				animationType="slide"
				transparent={true}
				visible={showWishlistModal}
				style={{
					backgroundColor: "black",
				}}
			>
				<View
					style={{
						flex: 1,
						backgroundColor: COLORS.primary,
						alignItems: "center",
						justifyContent: "center",
					}}
				>
					<View
						style={{
							backgroundColor: COLORS.white,
							width: "90%",
							borderRadius: 20,
							padding: 20,
							alignItems: "center",
						}}
					>
						<Text style={{ fontSize: 30, fontWeight: "bold" }}>Wishlist</Text>

						{/* <View
									style={{
									flexDirection: "row",
									justifyContent: "flex-start",
									alignItems: "center",
									marginVertical: 20,
									}}
								>
									<Text>Title{"\n"}</Text>
								</View>
								<View
									style={{
									flexDirection: "row",
									// justifyContent: "flex-start",
									// alignItems: "center",
									marginVertical: 20,
									}}
								>
									<TextInput style={{ padding: 5, width: "100%" }} />
								</View> */}
						<View
							style={{
								flexDirection: "row",
								justifyContent: "flex-start",
								alignItems: "center",
								marginVertical: 20,
							}}
						>
							<Text style={{ fontSize: 18 }}>
								Tell us what you like about our app and what you would like to
								be added/removed or modified in the app.
							</Text>
						</View>
						<View
							style={{
								flexDirection: "row",
								// justifyContent: "flex-start",
								alignItems: "center",
								marginVertical: 10,
							}}
						>
							<TextInput
								multiline
								numberOfLines={10}
								placeholder="Please enter your wishlist"
								onChangeText={(text) => setDescription(text)}
								value={description}
								style={{ padding: 20, width: "100%" }}
							/>
						</View>
						<Text style={{ color: COLORS.error }}>{error}</Text>
						<View
							style={{
								flexDirection: "row",
								justifyContent: "space-between",
							}}
						>
							<TouchableOpacity
								onPress={() => wishlist()}
								style={{
									backgroundColor: COLORS.black,
									padding: 20,
									// paddingHorizontal: 30,
									width: 120,
									borderRadius: 20,
								}}
							>
								<Text
									style={{
										textAlign: "center",
										color: COLORS.white,
										fontSize: 20,
									}}
								>
									Cancel
								</Text>
							</TouchableOpacity>
							<Text>{"         "}</Text>
							<TouchableOpacity
								onPress={() => handleWishlist()}
								style={{
									backgroundColor: COLORS.primary,
									padding: 20,
									paddingRight: 10,
									width: 120,
									borderRadius: 20,
								}}
							>
								<Text
									style={{
										textAlign: "center",
										color: COLORS.white,
										fontSize: 20,
									}}
								>
									Submit
								</Text>
							</TouchableOpacity>
						</View>
					</View>
				</View>
			</Modal>
		);
	}

	function UserInfo() {
		let image = userObj?.detail?.profile_pic;
		return (
			<>
				<View style={styles.userInfoSection}>
					<View style={{ flexDirection: "row", marginTop: 15 }}>
						<Image
							source={
								userObj?.detail?.profile_pic
									? {
											uri: `${userObj?.detail?.profile_pic}`,
									  }
									: require("./../assets/profile-pic2.jpeg")
							}
							style={
								image
									? {
											width: 80,
											height: 80,
											borderRadius: 80 / 2,
									  }
									: {
											width: 80,
											height: 80,
											borderRadius: 80 / 2,
											tintColor: COLORS.primary,
											backgroundColor: COLORS.white,
									  }
							}
						/>
						<View style={{ marginLeft: 20 }}>
							<Title
								style={[
									styles.title,
									{
										marginTop: 15,
										marginBottom: 5,
									},
								]}
							>
								{userObj?.user?.first_name} {userObj?.user?.last_name}
							</Title>

							<Caption style={styles.infoBoxText}>
								@{userObj?.user?.first_name}
							</Caption>
						</View>
					</View>
				</View>
				<View style={styles.userInfoSection}>
					<View style={styles.row}>
						<Icon name="email" color={COLORS.white} size={20} />
						<Text style={{ color: COLORS.white, marginLeft: 20 }}>
							{userObj?.user?.email}
						</Text>
					</View>
					{renderUpdateProfile()}
				</View>
			</>
		);
	}

	function FeedbackButton() {
		return (
			<View style={styles.infoBoxWrapper}>
				<TouchableOpacity
					style={[
						styles.infoBox,
						{
							// borderRightColor: "#dddddd",
							// borderRightWidth: 1,
						},
					]}
					onPress={() => {
						navigation.navigate("Friends");
					}}
				>
					<View
						style={{
							borderRadius: 15,
							backgroundColor: COLORS.secondary + "20",
							flexDirection: "row",
							paddingVertical: 15,
							paddingHorizontal: 30,
						}}
					>
						<Ionicons name="person-add" color={COLORS.white} size={25} />
						<Text style={styles.menuItemText}>Friends</Text>
						<Caption style={styles.infoBoxText}></Caption>
					</View>
				</TouchableOpacity>

				<TouchableOpacity
					style={styles.infoBox}
					onPress={() => {
						navigation.navigate("FeedbackRecieved");
					}}
				>
					<View style={styles.menuItem}>
						<Ionicons name="list" color={COLORS.white} size={25} />
						<Text style={styles.menuItemText}>Feedback Received</Text>
						<Caption style={styles.infoBoxText}></Caption>
					</View>
				</TouchableOpacity>
			</View>
		);
	}

	function MenuList() {
		return (
			<View style={styles.menuWrapper}>
				{/* Favorites */}
				<TouchableRipple onPress={() => {}}>
					<View style={styles.menuItem}>
						<Icon name="heart-outline" color={COLORS.white} size={25} />
						<Text style={styles.menuItemText}>Your Favorites</Text>
					</View>
				</TouchableRipple>
				<Line />
				{/* Wishlst */}
				<TouchableRipple
					onPress={() => {
						wishlist();
					}}
				>
					<View style={styles.menuItem}>
						<Icon name="playlist-edit" color={COLORS.white} size={25} />
						<Text style={styles.menuItemText}>Wishlist</Text>
					</View>
				</TouchableRipple>
				<Line />
				{/* Tell your Freinds */}
				<TouchableRipple
					onPress={() => {
						onshare();
					}}
				>
					<View style={styles.menuItem}>
						<Icon name="share-outline" color={COLORS.white} size={25} />
						<Text style={styles.menuItemText}>Tell Your Friends</Text>
					</View>
				</TouchableRipple>
				<Line />
				{/* Settings */}
				<TouchableRipple
					onPress={() => {
						navigation.navigate("Settings");
					}}
				>
					<View style={styles.menuItem}>
						<Ionicons name="ios-settings" color={COLORS.white} size={25} />
						<Text style={styles.menuItemText}>Settings</Text>
					</View>
				</TouchableRipple>
				<Line />
				{/* Logout */}
				<TouchableRipple
					onPress={() => {
						logout();
					}}
				>
					<View style={styles.menuItem}>
						<Ionicons name="log-out-outline" color={COLORS.white} size={25} />
						<Text style={styles.menuItemText}>Logout</Text>
					</View>
				</TouchableRipple>

				{/* Wishlist Modal */}
				{WishlistModalView()}
			</View>
		);
	}

	return (
		// Show Top of profile Screen

		<SafeAreaView style={styles.container}>
			<ScrollView style={{ flex: 1 }} showsVerticalScrollIndicator={false}>
				<StatusBar barStyle="light-content" backgroundColor={COLORS.primary} />
				{/* User Info */}
				{UserInfo()}

				{/* Feedback Box */}
				{FeedbackButton()}

				{/* Menu Lists */}
				{MenuList()}
			</ScrollView>
		</SafeAreaView>
	);
}
const styles = StyleSheet.create({
	container: {
		flex: 1,
		backgroundColor: COLORS.primary,
		paddingTop: 30,
	},
	userInfoSection: {
		paddingHorizontal: 30,
		marginBottom: 25,
	},
	title: {
		fontSize: 24,
		fontWeight: "bold",
		color: COLORS.white,
	},
	caption: {
		fontSize: 14,
		lineHeight: 14,
		fontWeight: "500",
	},
	row: {
		flexDirection: "row",
		marginBottom: 10,
	},
	infoBoxWrapper: {
		justifyContent: "space-between",
		flexDirection: "row",
		height: 100,
	},
	infoBox: {
		flexDirection: "row",
		paddingRight: 5,
		alignItems: "center",
		justifyContent: "center",
	},
	menuWrapper: {
		marginTop: 10,
		paddingBottom: 10,
	},
	menuItem: {
		borderRadius: 15,
		backgroundColor: COLORS.secondary + "20",
		flexDirection: "row",
		paddingVertical: 15,
		paddingHorizontal: 30,
	},
	menuItemText: {
		color: COLORS.white,
		marginLeft: 20,
		fontWeight: "600",
		fontSize: 16,
		lineHeight: 26,
	},
	infoBoxText: {
		color: COLORS.white,
	},
});
export default ProfileScreen;
