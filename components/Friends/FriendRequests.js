import { useEffect, useState, useContext } from "react";
import {
	View,
	FlatList,
	Text,
	StyleSheet,
	TouchableOpacity,
	Image,
	ActivityIndicator,
} from "react-native";
import { Button } from "react-native-paper";
import { COLORS, SIZES, icons } from "../../constants";
import { Context } from "../globalContext";
import { Avatar } from "react-native-paper";
import MaterialCommunityIcons from "react-native-vector-icons/MaterialCommunityIcons";
import Sentry from "../../utils/Sentry";
function FriendRequest({ navigation }) {
	const globalContext = useContext(Context);
	const { domain, userObj, users, NotificationDomain } = globalContext;
	const [FriendRequest, setFriendRequest] = useState([]);
	const [sentFriendRequest, setSentFriendRequest] = useState([]);
	const [message, setMessage] = useState("");
	const [loading, setLoading] = useState(true);

	function fetchFriendRequest() {
		fetch(`${domain}/api/friends_data/${userObj?.user?.id}`)
			.then((response) => response.json())
			.then((json) => {
				setFriendRequest(json?.friendRequestReceived);
				setSentFriendRequest(json?.friendRequestSent);
				setLoading(false);
				console.log("Friend request fetched");
			})
			.catch((error) => {
				alert("Please check your internet connection"),
					Sentry.Native.captureException(error);
			});
	}
	useEffect(() => {
		fetchFriendRequest();
	}, []);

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

	const handleAccept = (friendRequestId, sender) => {
		setLoading(true);
		fetch(
			`${domain}/api/friend_request_accept/${userObj?.detail?.id}/${friendRequestId}`
		)
			.then((response) => response.json())
			.then((json) => {
				setMessage("Accepted");
				fetch(`${domain}/api/friends_data/${userObj?.user?.id}`)
					.then((response) => response.json())
					.then((json) => {
						setFriendRequest(json?.friendRequestReceived);
						setLoading(false);
						console.log("fetched");
						Sentry.Native.captureMessage(
							`Friend request accepted ${userObj?.user?.email} - ${sender?.user?.email}`,
							"info"
						);
					})
					.catch((error) => {
						console.log(error), Sentry.Native.captureException(error);
					});
				// Fetch sender's notification token
				fetch(`${domain}/api/get_Notification_token/${sender?.user?.id}/`, {
					method: "GET",
				})
					.then((res) => {
						if (res.ok) {
							return res.json();
						}
					})
					.then((json) => {
						setMessage("accepted");
						HandleNotification(
							"Friend request accepted",
							`${userObj?.user?.first_name} ${userObj?.user?.last_name} accepted your friend request`,
							json.notification_token,
							{ data: "Friends" }
						);
					})
					.catch((error) => {
						console.log(error);
					});
			})
			.catch((error) => {
				console.log(error), Sentry.Native.captureException(error);
			});
		// .finally(setLoading(false));
	};

	function handleDecline(friendRequestSender) {
		setLoading(true);
		fetch(
			`${domain}/api/friend_request_decline/${userObj?.detail?.id}/${friendRequestSender?.id}`
		)
			.then((response) => response.json())
			.then((json) => {
				setMessage("declined");
				console.log("declined");
				fetch(`${domain}/api/friends_data/${userObj?.user?.id}`)
					.then((response) => response.json())
					.then((json) => {
						setFriendRequest(json?.friendRequestReceived);
						setLoading(false);
						Sentry.Native.captureMessage(
							`Friend request declined ${friendRequestSender?.sender?.user?.email} `,
							"info"
						);
						console.log("fetched");
					})
					.catch((error) => console.log(error));
			})
			.catch((error) => {
				console.log(error), Sentry.Native.captureException(error);
			});
		// .finally(setLoading(false));
	}

	function handleCancel(receiver) {
		setLoading(true);
		let body = JSON.stringify({
			receiver: receiver?.id,
		});
		fetch(`${domain}/api/friend_request_cancel/${userObj?.detail?.id}/`, {
			method: "POST",
			headers: {
				"Content-Type": "application/json",
			},
			body: body,
		})
			.then((res) => {
				if (res.ok) {
					return res.json();
				}
			})
			.then((json) => {
				Sentry.Native.captureMessage(
					`Friend request canceled ${userObj?.user?.email} - ${receiver?.email}`,
					"info"
				);
				setMessage("Friend request canceled");
				fetch(`${domain}/api/friends_data/${userObj?.user?.id}`)
					.then((response) => response.json())
					.then((json) => {
						setSentFriendRequest(json?.friendRequestSent);
						setLoading(false);
						console.log("fetched");
					})
					.catch((error) => console.log(error));
			})
			.catch((error) => {
				console.log(error), Sentry.Native.captureException(error);
			});
	}

	function renderFriendRequests() {
		return (
			<View>
				<FlatList
					data={FriendRequest}
					keyExtractor={({ id }, index) => id}
					showsVerticalScrollIndicator={false}
					contentContainerStyle={{ padding: 10 }}
					ItemSeparatorComponent={ItemSeparatorView}
					renderItem={ItemViewFriendRequests}
				/>
			</View>
		);
	}

	const ItemViewSentFriendRequests = ({ item }) => {
		return (
			<TouchableOpacity
				onPress={() => {
					navigation.navigate("FriendsProfile", {
						FriendsData: item.receiver,
					});
				}}
			>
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
						<Image
							source={
								item?.receiver?.profile_pic
									? {
											uri: `${item?.receiver?.profile_pic}`,
									  }
									: require("./../../assets/profile-pic.jpeg")
							}
							style={{
								width: 60,
								height: 60,
								borderRadius: 60 / 2,
							}}
						/>
						<Text
							style={{ maxWidth: "80%", color: COLORS.black, fontSize: 16 }}
						>
							{"  "}
							{`${item?.receiver?.user?.first_name} ${item?.receiver?.user?.last_name}`}
						</Text>
					</View>
					<TouchableOpacity
						style={{
							width: 60,
							height: 50,
							borderWidth: 2,
							borderRadius: 15,
							backgroundColor: COLORS.black,
							justifyContent: "center",
							alignItems: "center",
						}}
						onPress={() => handleCancel(item?.receiver)}
					>
						<MaterialCommunityIcons
							name="close-thick"
							style={{
								color: COLORS.white,
								fontSize: 25,
								textAlign: "center",
							}}
						/>
						{/* <Text style={{ maxWidth: "80%", color: COLORS.white }}>Cancel</Text> */}
					</TouchableOpacity>
				</View>
				{/* </TouchableOpacity> */}
			</TouchableOpacity>
		);
		// });
	};

	const ItemSeparatorView = () => {
		return (
			<View
				style={{ height: 0.5, width: "100%", backgroundColor: "#c8c8c8" }}
			></View>
		);
	};

	const ItemViewFriendRequests = ({ item }) => {
		// console.log(item.sender);
		return (
			<TouchableOpacity
				onPress={() => {
					navigation.navigate("FriendsProfile", {
						FriendsData: item.sender,
					});
				}}
			>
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
						<Image
							source={
								item?.sender?.profile_pic
									? {
											uri: `${item?.sender?.profile_pic}`,
									  }
									: require("./../../assets/profile-pic.jpeg")
							}
							style={{
								width: 60,
								height: 60,
								borderRadius: 60 / 2,
							}}
						/>
						<Text
							style={{ maxWidth: "80%", color: COLORS.black, fontSize: 16 }}
						>
							{"  "}
							{`${item?.sender?.user?.first_name} ${item?.sender?.user?.last_name}`}
						</Text>
					</View>
					<TouchableOpacity
						style={{
							width: 60,
							height: 50,
							borderWidth: 2,
							borderRadius: 15,
							backgroundColor: COLORS.black,
							justifyContent: "center",
							alignItems: "center",
						}}
						onPress={() => handleDecline(item)}
					>
						<MaterialCommunityIcons
							name="close-thick"
							style={{
								color: COLORS.white,
								fontSize: 30,
							}}
						/>
					</TouchableOpacity>
					<TouchableOpacity
						style={{
							width: 62,
							height: 50,
							borderWidth: 2,
							borderRadius: 15,
							borderColor: COLORS.primary,
							backgroundColor: COLORS.primary,
							justifyContent: "center",
							alignItems: "center",
						}}
						onPress={() => handleAccept(item.id, item.sender)}
					>
						<MaterialCommunityIcons
							name="check-bold"
							style={{
								color: COLORS.white,
								fontSize: 30,
							}}
						/>
						{/* <Text style={{ maxWidth: "80%", color: COLORS.black }}>Accept</Text> */}
					</TouchableOpacity>
				</View>
			</TouchableOpacity>
		);
		// });
	};

	function renderSentFriendRequests() {
		// console.log("sent" + sentFriendRequest);
		return (
			<View>
				{sentFriendRequest ? (
					<FlatList
						data={sentFriendRequest}
						keyExtractor={({ id }, index) => id}
						contentContainerStyle={{ padding: 10 }}
						showsVerticalScrollIndicator={false}
						ItemSeparatorComponent={ItemSeparatorView}
						renderItem={ItemViewSentFriendRequests}
					/>
				) : (
					<View
						style={{
							backgroundColor: COLORS.primary,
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
							<Text style={{ color: COLORS.white }}>
								You haven't sent a friend request
							</Text>
						</View>
					</View>
				)}
			</View>
		);
	}

	const HandleNotification = (title, body, Token, data) => {
		if (Token.length) {
			for (let i = 0; i < Token.length; i++) {
				console.log(Token[i]);
				let Notificationbody = JSON.stringify({
					to: `ExponentPushToken[${Token[i].token}]`,
					title: title,
					body: body,
					data: data,
				});
				fetch(`${NotificationDomain}`, {
					method: "POST",
					headers: {
						"Content-Type": "application/json",
					},
					body: Notificationbody,
				})
					.then((res) => {
						if (res.ok) {
							return res.json();
						}
					})
					.then((json) => {
						console.log("Notification sent");
					});
			}
		} else {
			console.log("no token");
		}
	};

	return (
		<View style={{ flex: 1 }}>
			{/* {renderNavBar()} */}
			{renderActivityIndicator()}
			<View style={{ paddingTop: 20 }}>
				{renderFriendRequests()}
				{renderSentFriendRequests()}
			</View>
		</View>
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
export default FriendRequest;
