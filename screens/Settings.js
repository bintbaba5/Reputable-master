import { useState, useContext, useEffect } from "react";
import {
	View,
	Text,
	StyleSheet,
	Switch,
	TouchableOpacity,
	Image,
	Alert,
	SafeAreaView,
} from "react-native";
// import { Picker } from "@react-native-picker/picker";
import * as Updates from "expo-updates";
import { COLORS, SIZES, icons } from "../constants";
import { Context } from "./../components/globalContext";
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as Notifications from "expo-notifications";
// import Constants from "expo-constants";
import * as Application from "expo-application";
import ActionSheet, {
	SheetProvider,
	registerSheet,
	SheetManager,
	SheetProps,
} from "react-native-actions-sheet";
import Navbar from "../components/NavBar";
function SettingsScreen({ navigation }) {
	const globalContext = useContext(Context);
	const { domain, userObj, expoPushToken, setUserObj } = globalContext;
	const [darkMode, setDarkMode] = useState(false);
	const [notification, setNotification] = useState(true);
	const [sound, setSound] = useState(false);
	const [vibration, SetVibration] = useState(false);
	const [privacy, setPrivacy] = useState(userObj?.detail?.privacy);
	const [color, setColor] = useState("Orange");
	const [updateChecking, setUpdateChecking] = useState(false);
	const version = Application.nativeApplicationVersion;

	useEffect(() => {
		const update = Updates.checkForUpdateAsync();
		if (update.isAvailable) {
			checkUpdate();
		}
		registerSheet("privacy-sheet", PrivacyOptions);
	}, []);

	const triggerUpdateCheck = async () => {
		try {
			const update = await Updates.checkForUpdateAsync();
			if (update.isAvailable) {
				Alert.alert(
					"An update is available.",
					"An update is available. Restart your app to see it.",
					[
						{
							text: "Cancel",
							onPress: () => console.log("Cancel Pressed"),
							style: "cancel",
						},
						{
							text: "OK",
							onPress: async () => {
								await Updates.fetchUpdateAsync();
								await Updates.reloadAsync();
							},
						},
					]
				);
				// alert("An update is available. Restart your app to see it.");
			} else {
				alert("Already the latest version");
			}
		} catch (error) {
			alert(error.message);
		}
	};

	async function checkUpdate() {
		var days = [
			"Sunday",
			"Monday",
			"Tuesday",
			"Wednesday",
			"Thursday",
			"Friday",
			"Saturday",
		];
		const weekday = days.indexOf("Sunday") + 1;
		const updateAvailable = await Notifications.scheduleNotificationAsync({
			content: {
				title: "Update Available",
				body: "Check for update and add new features",
				data: { data: "Settings" },
			},
			trigger: { weekday: weekday, repeats: true },
		});
		await Notifications.cancelScheduledNotificationAsync(updateAvailable);
	}

	useEffect(() => {
		async function NotificationPermission() {
			const NotificationPermission = await AsyncStorage.getItem(
				"NotificationPermission"
			);

			const isPermission = NotificationPermission === "true";

			{
				isPermission ? setNotification(true) : setNotification(false);
			}
		}
		NotificationPermission();
	}, []);

	function handleNotification(value) {
		if (value) {
			fetch(
				`${domain}/api/store_Notification_token/${userObj?.user?.id}/${expoPushToken}`,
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
					console.log("Token stored");
				})
				.catch((error) => {
					console.log(error);
				});
		} else {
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
				.then((json) => {
					AsyncStorage.setItem("NotificationPermission", `${false}`);
					console.log("Token removed");
				})
				.catch((error) => {
					console.log(error);
				});
		}
		setNotification(value);
	}

	const handlePrivacy = (id, option) => {
		SheetManager.hide(id);
		{
			option !== "Cancel"
				? setPrivacy(option)
				: setPrivacy(userObj?.detail?.privacy);
		}
		if (option !== "Cancel") {
			fetch(`${domain}/api/privacy/${userObj?.user?.id}/${option}/`, {
				method: "GET",
			})
				.then((res) => {
					if (res.ok) {
						return res.json();
					}
				})
				.then((json) => {
					console.log("Privacy stored");
				});
			fetch(`${domain}/api/update_social_media_info/${userObj?.detail?.id}/`, {
				method: "GET",
				headers: { "Content-Type": "application/json" },
			})
				.then((res) => {
					if (res.ok) {
						return res.json();
					} else {
						setError("Error update");
						// throw res.json();
					}
				})
				.then((json) => {
					setUserObj(json);
					AsyncStorage.setItem("userObj", JSON.stringify(json));
					console.log("Updated data restored successfuly");
					// navigation.navigate("Profile");
				})
				.catch((error) => {
					console.log(error);
				});
		}
	};

	let privacyOptions = ["OnlyMe", "Friends", "Everyone", "Cancel"];

	function PrivacyOptions(props) {
		return (
			<ActionSheet
				id={props.sheetId}
				statusBarTranslucent={false}
				drawUnderStatusBar={false}
				gestureEnabled={true}
				containerStyle={{
					paddingHorizontal: 12,
				}}
				springOffset={50}
				defaultOverlayOpacity={0.3}
			>
				<View style={{ backgroundColor: COLORS.lightGray }}>
					<Text
						style={{
							marginBottom: 10,
							color: "black",
							fontSize: 18,
							textAlign: "center",
						}}
					>
						Set your privacy mode
					</Text>
					{privacyOptions.map((item, key) => (
						<View key={key}>
							<TouchableOpacity
								onPress={() => {
									handlePrivacy(props.sheetId, item);
								}}
								style={{
									width: "100%",
									backgroundColor: COLORS.white,
									justifyContent: "center",
									alignItems: "center",
									height: 50,
								}}
							>
								{key == 3 ? (
									<Text style={{ fontSize: 18, color: COLORS.error }}>
										{item}
									</Text>
								) : (
									<Text style={{ fontSize: 18 }}>{item}</Text>
								)}
							</TouchableOpacity>
							<View
								style={{
									height: 20,
								}}
							/>
						</View>
					))}
				</View>
			</ActionSheet>
		);
	}

	return (
		<SheetProvider>
			<SafeAreaView
				style={{
					flex: 1,
					backgroundColor: COLORS.primary,
				}}
			>
				<View style={styles.container}>
					<Navbar navigation={navigation} />
					<View style={{ paddingTop: 20 }} />
					<View style={styles.menu}>
						<View style={styles.row}>
							<View style={styles.icon}></View>
							<Text style={styles.text}>Dark Mode</Text>
						</View>

						<Switch
							value={darkMode}
							onValueChange={() =>
								alert("Sorry, This feature is not available for now!")
							}
							trackColor={{ true: "black", false: "darkgray" }}
							thumbColor={darkMode ? "darkgray" : "#ebeae8"}
						/>
					</View>
					<View style={styles.menu}>
						<View style={styles.row}>
							<View style={styles.icon}></View>
							<Text style={styles.text}>Notification</Text>
						</View>

						<Switch
							value={notification}
							onValueChange={(value) => handleNotification(value)}
						/>
					</View>

					<TouchableOpacity
						style={styles.menu}
						onPress={() => {
							SheetManager.show("privacy-sheet");
						}}
					>
						<View
							style={{
								flexDirection: "row",
								alignItems: "center",
								flexWrap: "wrap",
							}}
						>
							<View style={styles.icon}></View>
							<Text style={styles.text}>Share Result With</Text>
						</View>
						<Text
							style={{
								maxWidth: "80%",
								color: COLORS.black,
								fontSize: 17,
								textAlign: "left",
							}}
						>
							{privacy}
						</Text>
					</TouchableOpacity>

					{/* <View style={styles.menu}>
					<View style={styles.row}>
						<View style={styles.icon}></View>
						<Text style={styles.text}>Default Colors</Text>
					</View>

					<Picker
						selectedValue={color}
						onValueChange={(value, index) => setColor(value)}
						mode="dropdown" // Android only
						style={styles.picker}
					>
						<Picker.Item label="Red" value="red" />
						<Picker.Item label="Green" value="green" />
						<Picker.Item label="Blue" value="blue" />
						<Picker.Item label="Orange" value="orange" />
						<Picker.Item label="Purple" value="purple" />
					</Picker>
				</View> */}

					{/* <View style={styles.menu}>
				<View style={styles.row}>
					<View style={styles.icon}></View>
					<Text style={styles.text}>Font Size</Text>
				</View>

				<Picker
					selectedValue={font}
					onValueChange={(value, index) => setFont(value)}
					mode="dropdown" // Android only
					style={styles.picker}
				>
					<Picker.Item label="14" value="14" />
					<Picker.Item label="18" value="18" />
					<Picker.Item label="24" value="24" />
					<Picker.Item label="28" value="28" />
				</Picker>
			</View> */}
					<View
						style={{
							backgroundColor: COLORS.lightGray,
							position: "absolute",
							bottom: 30,
							left: 0,
							right: 0,
							alignItems: "center",
							justifyContent: "center",
							borderRadius: 25,
						}}
					>
						<TouchableOpacity
							style={{ padding: 20 }}
							onPress={async () => {
								await triggerUpdateCheck();
							}}
						>
							<View style={{ alignItems: "center", flexWrap: "wrap" }}>
								{/* <View style={styles.icon}></View> */}
								<Text style={{ color: COLORS.black, fontSize: 20 }}>
									Check for update
								</Text>
								<Text>current version : {version}</Text>
							</View>
						</TouchableOpacity>
					</View>
				</View>
			</SafeAreaView>
		</SheetProvider>
	);
}
const styles = StyleSheet.create({
	container: {
		flex: 1,
		backgroundColor: COLORS.primary,
	},
	menu: {
		backgroundColor: COLORS.lightGray,
		padding: 15,
		borderRadius: 10,
		flexDirection: "row",
		alignItems: "center",
		justifyContent: "space-between",
		marginBottom: 20,
	},
	row: {
		flexDirection: "row",
		alignItems: "center",
		flexWrap: "wrap",
	},
	icon: {
		width: 24,
		height: 24,
		backgroundColor: COLORS.lightgreen,
		opacity: 0.4,
		borderRadius: 5,
		marginRight: 15,
	},
	text: { maxWidth: "80%", color: COLORS.black, fontSize: 17 },
	picker: {
		marginVertical: 10,
		width: 120,
		padding: 10,
		borderWidth: 1,
		borderColor: "#666",
	},
});
export default SettingsScreen;
