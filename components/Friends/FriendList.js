import { useEffect, useState, useContext } from "react";
import {
	View,
	FlatList,
	Text,
	SafeAreaView,
	StyleSheet,
	TouchableOpacity,
	StatusBar,
	TextInput,
	Image,
	ActivityIndicator,
	Alert,
} from "react-native";
import { COLORS, SIZES, icons } from "../../constants";
import Ionicons from "react-native-vector-icons/Ionicons";
import { Context } from "../globalContext";
import { Avatar } from "react-native-paper";
import Sentry from "../../utils/Sentry";
function FriendsList({ navigation }) {
	const globalContext = useContext(Context);
	const {
		domain,
		userObj,
		SetMessageUnreadCount,
		readChanged,
		setReadChanged,
	} = globalContext;
	const [Friends, setFriends] = useState([]);
	const [filteredFriends, setFilteredFriends] = useState([]);
	const [search, setSearch] = useState("");
	const [loading, setLoading] = useState(true);
	function fetchFriends() {
		fetch(`${domain}/api/friends_data/${userObj?.user?.id}`)
			.then((response) => response.json())
			.then((json) => {
				// setFilteredFriends(json?.friendList?.friends);
				// setFriends(json?.friendList?.friends);
				setFilteredFriends(json?.friends);
				setFriends(json?.friends);
				SetMessageUnreadCount(json?.friendMessages);
				setLoading(false);
				setReadChanged(false);
				console.log("Friend list fetched");
			})
			.catch((error) => {
				alert("Please check your internet connection"),
					Sentry.Native.captureException(error);
			});
	}
	useEffect(() => {
		fetchFriends();

		// fix go back and navigate to screen with replace
	}, [readChanged]);

	const ItemViewFriends = ({ item }) => {
		if (item.length != 0) {
			return (
				<>
					<TouchableOpacity
						style={{
							backgroundColor: COLORS.white,
							padding: 15,
							borderRadius: 10,
							flexDirection: "row",
							alignItems: "center",
							justifyContent: "space-between",
							marginBottom: 20,
						}}
						onPress={() =>
							navigation.navigate("FriendsProfile", {
								FriendsData: item,
							})
						}
					>
						<View
							style={{
								flexDirection: "row",
								alignItems: "center",
								flexWrap: "wrap",
								// width: "60%",
							}}
						>
							<Image
								source={
									item?.profile_pic
										? { uri: `${item?.profile_pic}` }
										: require("./../../assets/profile-pic2.jpeg")
								}
								style={
									item?.profile_pic
										? {
												width: 60,
												height: 60,
												borderRadius: 60 / 2,
										  }
										: {
												width: 60,
												height: 60,
												borderRadius: 60 / 2,
												tintColor: COLORS.primary,
												backgroundColor: COLORS.white,
										  }
								}
							/>
							<Text
								style={{
									// maxWidth: "80%",
									color: COLORS.black,
									fontSize: 17,
									fontWeight: "500",
								}}
							>
								{"  "}
								{item?.user?.first_name} {item?.user?.last_name}
							</Text>
						</View>
					</TouchableOpacity>
					<View
						style={{
							position: "absolute",
							top: 20,
							right: 10,
							flexDirection: "row",
							alignSelf: "flex-end",
							justifyContent: "space-evenly",
							width: "40%",
						}}
					>
						<View style={{ width: "40%" }}>
							<TouchableOpacity
								style={{
									justifyContent: "center",
									alignItems: "center",

									backgroundColor: COLORS.primary,
									borderRadius: 10,
								}}
								onPress={() => {
									navigation.navigate("GiveFeedback", {
										receiver: item,
									});
								}}
							>
								<View
									style={{
										flexDirection: "row",
										width: "40%",
										height: 50,
										justifyContent: "center",
										alignItems: "center",
									}}
								>
									<Image
										source={icons.feedback}
										style={{
											width: 35,
											height: 35,
											tintColor: COLORS.white,
										}}
									/>
									{/* <Text style={{ color: COLORS.white, fontSize: 20 }}>
									{" "}
									UnFriend{" "}
								</Text> */}
								</View>
							</TouchableOpacity>
						</View>
						<View>
							<Text>{"   "}</Text>
						</View>
						<View>
							<TouchableOpacity
								style={{
									justifyContent: "center",
									alignItems: "center",
									// width: 60,
									backgroundColor: COLORS.black,
									borderRadius: 10,
								}}
								onPress={() => {
									handleChat(item);
								}}
							>
								{item?.UnreadMessages > 0 ? (
									<View style={{ position: "absolute", top: -5, right: 5 }}>
										<View
											style={{
												backgroundColor: COLORS.red,
												height: 20,
												width: 20,
												borderRadius: 10,
											}}
										>
											<Text
												style={{ color: COLORS.white, textAlign: "center" }}
											>
												{item?.UnreadMessages}
											</Text>
										</View>
									</View>
								) : null}
								<View
									style={{
										flexDirection: "row",
										flexDirection: "row",
										width: 60,
										height: 50,
										justifyContent: "center",
										alignItems: "center",
									}}
								>
									<Ionicons
										name="ios-chatbubbles"
										color={COLORS.white}
										size={30}
									/>
									{/* <Text style={{ color: COLORS.white, fontSize: 20 }}>
								{" "}
								UnFriend{" "}
							</Text> */}
								</View>
							</TouchableOpacity>
						</View>
					</View>
				</>
			);
		} else {
			return (
				<View
					style={{
						backgroundColor: COLORS.white,
						padding: 15,
						borderRadius: 10,
						flexDirection: "row",
						alignItems: "center",
						justifyContent: "space-between",
						marginBottom: 20,
					}}
				>
					<View
						style={{
							flexDirection: "row",
							alignItems: "center",
							flexWrap: "wrap",
						}}
					>
						<Text>You have no Friends</Text>
					</View>
				</View>
			);
		}
		// });
	};

	const handleChat = (item) => {
		fetch(`${domain}/chat/chatflag/${userObj?.user?.id}/`, {
			method: "GET",
			headers: {
				"Content-Type": "application/json",
			},
		})
			.then((res) => {
				return res.json();
			})
			.then((json) => {
				if (json.success) {
					navigation.navigate("Chat", { recipient: item });
				} else {
					alert(json.message);
				}
			})
			.catch((error) => {
				console.log(error);
			});
	};

	const ItemSeparatorView = () => {
		return (
			<View
				style={{ height: 0.5, width: "100%", backgroundColor: "#c8c8c8" }}
			></View>
		);
	};

	const searchFilter = (text) => {
		if (text) {
			const newData = Friends.filter((item) => {
				const fullName = `${item.user.first_name} ${item.user.last_name}`;
				const itemData = fullName ? fullName : "";

				const textData = text;
				return itemData.indexOf(textData) > -1;
			});
			// console.log(newData);
			setFilteredFriends(newData);
			setSearch(text);
		} else {
			setFilteredFriends(Friends);
			setSearch(text);
		}
	};

	function renderSearch() {
		return (
			<TextInput
				style={styles.textInputStyle}
				value={search}
				placeholder="Search Here"
				underlineColorAndroid="transparent"
				onChangeText={(text) => searchFilter(text)}
			/>
		);
	}

	function renderActivityIndicator() {
		if (loading) {
			return (
				<View style={{ flex: 1 }}>
					<ActivityIndicator
						size="large"
						loading={loading}
						color={COLORS.white}
					/>
				</View>
			);
		}
		return null;
	}

	return (
		<SafeAreaView
			style={{
				flex: 1,
			}}
		>
			<View style={{ flex: 1 }}>
				{renderSearch()}

				{renderActivityIndicator()}
				{/* Display all users from the database Except from current user */}
				{!loading ? (
					<>
						{filteredFriends ? (
							<FlatList
								data={filteredFriends}
								keyExtractor={({ id }, index) => id}
								showsVerticalScrollIndicator={false}
								contentContainerStyle={{ padding: 10 }}
								ItemSeparatorComponent={ItemSeparatorView}
								renderItem={ItemViewFriends}
							/>
						) : (
							<View
								style={{
									backgroundColor: COLORS.white,
									padding: 15,
									borderRadius: 10,
									flexDirection: "row",
									alignItems: "center",
									justifyContent: "center",
									marginBottom: 20,
								}}
							>
								<View
									style={{
										flexDirection: "row",
										alignItems: "center",
										flexWrap: "wrap",
									}}
								>
									<Text style={{ color: COLORS.black }}>
										You have no Friends
									</Text>
								</View>
							</View>
						)}
					</>
				) : null}
			</View>
		</SafeAreaView>
	);
}
const styles = StyleSheet.create({
	itemStyle: {
		padding: 15,
	},
	textInputStyle: {
		height: 50,
		borderWidth: 1,
		paddingLeft: 20,
		margin: 5,
		borderColor: "#009688",
		backgroundColor: "white",
	},
});
export default FriendsList;
