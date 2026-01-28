import { StatusBar } from "expo-status-bar";
import { useState, useEffect, useContext } from "react";
import {
	View,
	FlatList,
	Text,
	StyleSheet,
	TouchableOpacity,
	Image,
	SafeAreaView,
} from "react-native";
import { Context } from "../components/globalContext";
import { COLORS, FONTS, SIZES, icons, images } from "../constants";
import { SharedElement } from "react-navigation-shared-element";
import Navbar from "../components/NavBar";
const GiveFeedback = ({ navigation, route }) => {
	const { receiver } = route.params;
	const globalContext = useContext(Context);
	const { domain, questionnaireData } = globalContext;
	const [notificationToken, setNotificationToken] = useState([]);

	useEffect(() => {
		fetch(`${domain}/api/get_Notification_token/${receiver?.user?.id}/`, {
			method: "GET",
		})
			.then((res) => {
				if (res.ok) {
					return res.json();
				}
			})
			.then((json) => {
				console.log("Token fetched");
				setNotificationToken(json.notification_token);
			})
			.catch((error) => {
				console.log(error);
			});
	}, []);

	// console.log(notificationToken);
	function CategoriesView(data) {
		let item = data.item;

		return (
			<View style={{ paddingVertical: "5%", alignItems: "center" }}>
				<TouchableOpacity>
					{item.is_active === true ? (
						<TouchableOpacity
							onPress={() => {
								navigation.navigate("Detail", {
									item: item,
									receiver: receiver,
									notificationToken: notificationToken,
									introQuestion: questionnaireData[0].questions.length,
								});
							}}
							style={styles.button}
						>
							<View
								style={{
									flexDirection: "row",
									justifyContent: "space-evenly",
								}}
							>
								<View>
									<Text
										style={{
											fontSize: 38,
											textAlign: "center",
											margin: 10,
											color: COLORS.black,
											fontWeight: "bold",
										}}
									>
										{item.title}
									</Text>
									<Text
										style={{
											paddingLeft: 10,
											fontSize: 13,
											width: 250,
											color: COLORS.darkgray,
										}}
									>
										{item.description}
									</Text>
									<View
										style={{
											flexDirection: "row",
											justifyContent: "space-between",
											paddingTop: 10,
											width: 240,
										}}
									>
										<Text
											style={{
												paddingLeft: 10,
												fontSize: 13,
												color: COLORS.gray,
											}}
										>
											{item?.subcategory.length} Subcategories
										</Text>
										<Text
											style={{
												paddingLeft: 10,
												fontSize: 13,
												color: COLORS.gray,
											}}
										>
											{item?.questions.length +
												questionnaireData[0].questions.length}{" "}
											Questions
										</Text>
									</View>
								</View>
								<View style={{ paddingTop: 10, paddingRight: 10 }}>
									<SharedElement id={item.id}>
										<Image
											source={{ uri: `${item.category_pic}` }}
											style={{
												paddingBottom: 10,
												width: 110,
												height: 140,
												tintColor: COLORS.primary,
											}}
											resizeMode="contain"
										/>
									</SharedElement>
								</View>
							</View>
						</TouchableOpacity>
					) : null}
				</TouchableOpacity>
			</View>
		);
	}

	function renderCategory() {
		return (
			<View
				style={{
					flex: 1,
					backgroundColor: COLORS.primary,
					paddingTop: 10,
					// padding: 25,
					height: "100%",
					alignItems: "center",
				}}
			>
				<StatusBar style="light" />
				{/* Show Welcome Text */}

				{/* <InnerContainer> */}
				<Text
					style={{
						fontSize: 30,
						fontWeight: "bold",
						textAlign: "center",
						color: COLORS.white,
					}}
					welcome={true}
				>
					Give feedback to {receiver?.user?.first_name}
				</Text>

				{/* <WelcomeContainer> */}
				{/* Choose Survey Catagory */}
				<Text
					style={{
						fontSize: 28,
						textAlign: "center",
						margin: 10,
						color: COLORS.white,
					}}
				>
					Select category
				</Text>
				{/* <StyledFormArea> */}
				<View
					style={{
						flexDirection: "row",
						// justifyContent: "space-between",
						alignItems: "center",
					}}
				>
					{/* Survey Catagories */}

					<FlatList
						data={questionnaireData}
						keyExtractor={({ id }, index) => id}
						renderItem={CategoriesView}
					/>
				</View>
			</View>
		);
	}
	return (
		// Welcome Page After User Logged In
		<SafeAreaView
			style={{
				flex: 1,
				backgroundColor: COLORS.primary,
				paddingTop: 30,
			}}
		>
			<Navbar navigation={navigation} />

			{renderCategory()}
		</SafeAreaView>
	);
};
const styles = StyleSheet.create({
	container: {
		width: 500,
		height: 200,
		// padding: 5,
		flexDirection: "row",
		flexWrap: "wrap",
	},

	image: {
		width: "auto",
		height: "100%",
	},
	inner: {
		flex: 1,
		backgroundColor: "rgba(242, 145, 0, 0.4)",
		alignItems: "center",
		justifyContent: "center",
	},

	button: {
		width: 360,
		height: 150,
		justifyContent: "center",
		borderRadius: 10,
		backgroundColor: COLORS.white,
	},
	buttonText: {
		fontSize: 38,
		textAlign: "center",
		margin: 10,
		color: "black",
	},
});
export default GiveFeedback;
