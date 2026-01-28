import {
	View,
	FlatList,
	Text,
	SafeAreaView,
	StyleSheet,
	TouchableOpacity,
	StatusBar,
	Image,
	ScrollView,
	Button,
	Modal,
} from "react-native";
import { Avatar, Title, Caption } from "react-native-paper";
import React, { useState, useEffect, useContext } from "react";
import { Context } from "../globalContext";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";
import { COLORS, SIZES, icons } from "../../constants";
import { DifferentialResult } from "../Feedback";
import AnimationLoader from "../AnimationLoader";
import MutualFriendsList from "./MutualFriendsList";
import Sentry from "../../utils/Sentry";
const FriendsProfile = ({ navigation, route }) => {
	const { FriendsData } = route.params;
	const globalContext = useContext(Context);
	const { domain, userObj, NotificationDomain, questionnaireData } =
		globalContext;
	const [MutualFriends, setMutualFriends] = useState();
	const [friendRequests, setFriendRequests] = useState();
	const [friendRequestData, setFriendRequestData] = useState();
	const [isFriend, setIsFriend] = useState(false);
	const [isFriendRequestSent, setIsFriendRequestSent] = useState(false);
	const [isFriendRequestReceived, setIsFriendRequestReceived] = useState(false);
	const [message, setMessage] = useState();
	const [FriendRequestsent, setFriendRequestsent] = useState(false);
	const [notificationToken, setNotificationToken] = useState([]);
	const [loading, setLoading] = useState(true);
	const [FeedbackData, setFeedbackData] = useState();
	const [ProfessionalFeedbackata, setProfessionalFeedbackata] = useState();
	const [viewMore, setViewMore] = useState(false);
	const [MutualFriendsModal, setMutualFriendsModal] = useState(false);
	const [showDescription, setShowDescription] = useState(false);
	let CategoryData = questionnaireData[0];
	// console.log(FriendsData);
	useEffect(() => {
		const fetchFeedbackData = async (category) => {
			fetch(
				`${domain}/api/feedback_received_category/${FriendsData?.user?.id}/${category}`,
				{
					method: "GET",
				}
			)
				.then((res) => {
					if (res.ok) {
						return res.json();
					} else {
						throw res.json();
					}
				})
				.then((json) => {
					//   console.log(json?.Personal?.Average.length);
					{
						json?.Personal?.Average.length === 5
							? setFeedbackData(json)
							: json?.Personal?.Average.length === 4
							? setProfessionalFeedbackata(json)
							: null;
					}
					const show =
						!json?.Others?.Average.length && !json?.Personal?.Average.length;
					setShowDescription(!show);
					// setFeedbackData(json);
					setLoading(false);
				})
				.catch((error) => {
					console.log(error), Sentry.Native.captureException(error);
				});
		};
		const fetchMutualFriends = async () => {
			await fetch(
				`${domain}/api/mutual_friend_list/${userObj?.user?.id}/${FriendsData?.user?.id}`
			)
				.then((response) => response.json())
				.then((json) => {
					//   console.log(FriendsData);
					{
						json.is_friend
							? (setIsFriend(json.is_friend), setMutualFriends(json.friends))
							: json.friendRequestReceived?.is_active
							? (setIsFriendRequestReceived(true),
							  setFriendRequestData(json.friendRequestReceived))
							: json.friendRequestSent?.is_active
							? (setIsFriendRequestSent(true),
							  setFriendRequestData(json.friendRequestSent))
							: setFriendRequestsent(true);
					}
				})
				.catch((error) => {
					console.log(error), Sentry.Native.captureException(error);
				});

			// .finally(setLoading(false));
		};
		fetchFeedbackData(2);
		fetchFeedbackData(3);
		fetchMutualFriends();
		// registerSheet("MutualFriends", renderMutualFriend2);
	}, [message, MutualFriendsModal]);

	useEffect(() => {
		const fetchNotificationToken = async () => {
			fetch(`${domain}/api/get_Notification_token/${FriendsData?.user?.id}/`, {
				method: "GET",
			})
				.then((res) => {
					if (res.ok) {
						return res.json();
					}
				})
				.then((json) => {
					setNotificationToken(json.notification_token);

					console.log("notification token fetched");
				})
				.catch((error) => {
					console.log(error);
				});
		};
		fetchNotificationToken();
	}, []);

	function handleSendFriendRequest(senderId, receiverId) {
		// console.log(FriendsData);
		let body = JSON.stringify({
			sender: senderId,
			receiver: receiverId,
		});
		console.log("send request func");
		fetch(`${domain}/api/send_friend_request/`, {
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
				setMessage("send friend request");
				console.log("send friend request");
				HandleNotification(
					"You have received a friend request",
					`${userObj?.user?.first_name} ${userObj?.user?.last_name} have sent you a friend request`,
					notificationToken,
					{ data: "Friends" }
				);
			})
			.catch((error) => {
				console.log(error), Sentry.Native.captureException(error);
			});
	}

	function handleCancelFriendRequest(receiverId) {
		let body = JSON.stringify({
			receiver: receiverId,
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
				setMessage("friend request canceled");
				console.log("success cancel");
				// navigation.goBack();
				setIsFriendRequestSent(false);
			})
			.catch((error) => {
				console.log(error);
			});
	}

	function handleUnFriendRequest(receiverId) {
		let body = JSON.stringify({
			removee: receiverId,
		});
		console.log("loggin func");
		fetch(`${domain}/api/friend_remove/${userObj?.detail?.id}/`, {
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
				setMessage("unfriend");
				console.log("success unfriend");
				Sentry.Native.captureMessage(
					`Friend unfriended ${userObj?.user?.id} - ${receiverId}`
				);
				navigation.goBack();
			})
			.catch((error) => {
				console.log(error), Sentry.Native.captureException(error);
			});
	}

	function handleAccept(friendRequestId) {
		fetch(
			`${domain}/api/friend_request_accept/${userObj?.detail?.id}/${friendRequestId}`
		)
			.then((response) => response.json())
			.then((json) => {
				setMessage("Friend request accept");
				console.log("accepted");
				HandleNotification(
					"Friend request accepted",
					`${userObj?.user?.first_name} ${userObj?.user?.last_name} accepted your friend request`,
					notificationToken,
					{ data: "Friends" }
				);
				Sentry.Native.captureMessage(
					`Friend request accepted ${userObj?.user?.id} - ${friendRequestId}`
				);
			})
			.catch((error) => {
				console.log(error), Sentry.Native.captureException(error);
			});
		// .finally(setLoading(false));
	}

	function handleDecline(friendRequestId) {
		fetch(
			`${domain}/api/friend_request_decline/${userObj?.user?.id}/${friendRequestId}`
		)
			.then((response) => response.json())
			.then((json) => {
				setMessage("declined");
				console.log("declined");
				// navigation.goBack();
				setIsFriendRequestReceived(false);
			})
			.catch((error) => {
				console.log(error), Sentry.Native.captureException(error);
			});
		// .finally(setLoading(false));
	}

	function renderNav() {
		return (
			<View
				style={{
					flexDirection: "row",
					// paddingTop: 30,
					justifyContent: "space-between",
					alignItems: "flex-end",
					paddingHorizontal: SIZES.padding,
					// backgroundColor: "#77eed8",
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
							height: 30,
							tintColor: COLORS.white,
						}}
					/>
				</TouchableOpacity>
				<TouchableOpacity
					style={{
						justifyContent: "center",
						alignItems: "flex-end",
						width: 50,
					}}
					onPress={() => navigation.navigate("Home")}
				>
					<Image
						source={icons.home}
						style={{
							width: 30,
							height: 30,
							tintColor: COLORS.white,
						}}
					/>
				</TouchableOpacity>
			</View>
		);
	}

	function renderUnfriend() {
		return (
			<View
				style={{
					flexDirection: "row",
					paddingTop: 30,
					justifyContent: "space-between",
					alignItems: "flex-end",
					paddingHorizontal: SIZES.padding,
					// backgroundColor: "#77eed8",
				}}
			>
				<TouchableOpacity></TouchableOpacity>
				<TouchableOpacity
					style={{
						justifyContent: "center",
						alignItems: "flex-end",
						width: 125,
						backgroundColor: COLORS.primary,
						borderRadius: 30,
					}}
					onPress={() => handleUnFriendRequest(FriendsData?.id)}
				>
					<View style={{ flexDirection: "row" }}>
						<Image
							source={icons.unfriend}
							style={{
								width: 30,
								height: 30,
								tintColor: COLORS.white,
							}}
						/>
						<Text style={{ color: COLORS.white, fontSize: 20 }}>
							{" "}
							UnFriend{" "}
						</Text>
					</View>
				</TouchableOpacity>
			</View>
		);
	}

	function renderInfoBox() {
		return (
			<>
				<View style={styles.userInfoSection}>
					<Image
						source={
							FriendsData?.profile_pic
								? { uri: `${FriendsData?.profile_pic}` }
								: require("./../../assets/profile-pic.jpeg")
						}
						style={{
							width: 200,
							height: 200,
							borderRadius: 200 / 2,
						}}
					/>
					<View style={{ flexDirection: "row", marginTop: 15 }}>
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
								{FriendsData?.user?.first_name} {FriendsData?.user?.last_name}
							</Title>
							<Caption style={styles.infoBoxText}>
								@{FriendsData?.user?.username}
							</Caption>
						</View>
					</View>
				</View>
				<View style={styles.userInfoSection}>
					<View style={styles.row}>
						<Icon name="email" color={COLORS.white} size={20} />
						<Text style={{ color: COLORS.white, marginLeft: 20 }}>
							{FriendsData?.user?.email}
						</Text>
					</View>
				</View>
			</>
		);
	}

	function MutualFriendsItem(item) {
		// console.log(item);
		// console.log(Object.keys(MutualFriends).length);
		return (
			<View style={{ flexDirection: "row", justifyContent: "space-between" }}>
				<Text style={{ color: COLORS.white }}>
					{item?.item?.user?.first_name} {item?.item?.user?.last_name}
					{Object.keys(MutualFriends).length > 1 ? " || " : null}
				</Text>
			</View>
		);
	}

	function renderIsFriend() {
		// CheckFriendRequest();

		return (
			<View style={styles.infoBoxWrapper}>
				<TouchableOpacity
					style={[
						styles.infoBox,
						{
							borderRightColor: "#dddddd",
							borderRightWidth: 1,
						},
					]}
					onPress={() => {
						setMutualFriendsModal(true);
						// SheetManager.show("MutualFriends");
					}}
				>
					<Title style={styles.infoBoxText}>Mutual Friends</Title>
					<Caption style={styles.infoBoxText}>
						<View
							style={{ flexDirection: "row", justifyContent: "space-between" }}
						>
							<FlatList
								horizontal
								data={MutualFriends}
								keyExtractor={({ id }, index) => id}
								renderItem={MutualFriendsItem}
							/>
						</View>
					</Caption>
				</TouchableOpacity>

				<TouchableOpacity
					style={styles.infoBox}
					onPress={() => {
						navigation.navigate("GiveFeedback", {
							receiver: FriendsData,
						});
					}}
				>
					<Title style={styles.infoBoxText}>Give Feedback</Title>
					<Caption style={styles.infoBoxText}></Caption>
				</TouchableOpacity>
			</View>
		);
	}

	function renderIsFriendRequestReceieved() {
		return (
			<View
				style={{
					flexDirection: "row",
					justifyContent: "space-evenly",
					// width: 250,
				}}
			>
				<TouchableOpacity
					style={{
						justifyContent: "center",
						alignItems: "center",
						width: "40%",
						height: 50,
						borderWidth: 2,
						borderRadius: 5,
						// borderColor: COLORS.white,
						backgroundColor: COLORS.black,
					}}
					onPress={() => {
						handleDecline(friendRequestData.id);
					}}
				>
					<Text
						style={{
							textAlign: "center",
							fontSize: 20,
							fontWeight: "500",
							color: COLORS.white,
						}}
					>
						Decline Request
					</Text>
				</TouchableOpacity>

				<TouchableOpacity
					style={{
						justifyContent: "center",
						alignItems: "center",
						width: "40%",
						height: 50,
						borderWidth: 2,
						borderRadius: 5,
						borderColor: COLORS.white,
						backgroundColor: COLORS.white,
					}}
					onPress={() => {
						handleAccept(friendRequestData.id);
					}}
				>
					<Text
						style={{
							textAlign: "center",
							fontSize: 20,
							fontWeight: "500",
							color: COLORS.black,
						}}
					>
						Accept Request
					</Text>
				</TouchableOpacity>
			</View>
		);
	}

	function renderIsFriendRequestSent() {
		// CheckFriendRequest();
		return (
			<View style={{ justifyContent: "center", alignItems: "center" }}>
				<TouchableOpacity
					style={{
						justifyContent: "center",
						alignItems: "center",
						width: "90%",
						height: 50,
						borderColor: COLORS.black,
						borderWidth: 2,
						borderRadius: 5,
						backgroundColor: COLORS.black,
					}}
					onPress={() => {
						handleCancelFriendRequest(FriendsData?.id);
					}}
				>
					<Text
						style={{
							textAlign: "center",
							fontSize: 20,
							fontWeight: "500",
							color: COLORS.white,
						}}
					>
						Cancel Friend Request
					</Text>
				</TouchableOpacity>
			</View>
		);
	}

	function renderSendFriendRequest() {
		// CheckFriendRequest();
		return (
			<View style={{ justifyContent: "center", alignItems: "center" }}>
				<TouchableOpacity
					style={{
						justifyContent: "center",
						alignItems: "center",
						width: "90%",
						height: 50,
						borderColor: COLORS.white,
						borderWidth: 2,
						borderRadius: 5,
						backgroundColor: COLORS.white,
					}}
					onPress={() => {
						handleSendFriendRequest(userObj?.detail?.id, FriendsData?.id);
					}}
				>
					<Text
						style={{ textAlign: "center", fontSize: 20, fontWeight: "500" }}
					>
						Send Friend Request
					</Text>
				</TouchableOpacity>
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

	function renderMutualFriend() {
		// console.log(FriendsData);
		return (
			<Modal
				animationType="fade"
				transparent={true}
				visible={MutualFriendsModal}
				onRequestClose={() => {
					setMutualFriendsModal(false);
				}}
				style={{ flex: 1 }}
			>
				<MutualFriendsList
					navigation={navigation}
					setMutualFriendsModal={setMutualFriendsModal}
					MutualFriendsModal={MutualFriendsModal}
					MutualFriends={MutualFriends}
				/>
			</Modal>
		);
	}

	const renderResultSummary = (subCategory, FeedbackData) => {
		return (
			<>
				<View style={{ height: 20 }} />
				<Text
					style={{
						fontSize: 28,
						textAlign: "center",
						color: COLORS.white,
						fontWeight: "800",
					}}
				>
					{subCategory?.title} Assessment
				</Text>
				<DifferentialResult
					subCategory={subCategory.subcategory}
					FeedbackData={FeedbackData}
					showDescription={showDescription}
				/>
				{/* <FriendsDataResult
					subCategory={questionnaireData[0].subcategory}
					FeedbackData={FeedbackData}
				/> */}
			</>
		);
	};

	function renderMoreButton() {
		return (
			<Button
				title={viewMore ? "View less" : "To view more click here"}
				onPress={() => setViewMore(!viewMore)}
				color={COLORS.black}
			/>
		);
	}
	return (
		<>
			{loading ? (
				<AnimationLoader />
			) : (
				<SafeAreaView style={styles.container}>
					<ScrollView>
						<StatusBar barStyle="light-content" backgroundColor="#197f7f" />
						{/* User Info */}
						{MutualFriendsModal ? (
							renderMutualFriend()
						) : (
							<View>
								{renderNav()}

								{isFriend ? <>{renderUnfriend()}</> : null}

								{renderInfoBox()}

								{/* Feedback Box */}
								{isFriend ? (
									<>{renderIsFriend()}</>
								) : (
									<>
										{isFriendRequestReceived ? (
											<>{renderIsFriendRequestReceieved()}</>
										) : (
											<>
												{isFriendRequestSent ? (
													<>{renderIsFriendRequestSent()}</>
												) : (
													<>
														{FriendRequestsent ? (
															<>{renderSendFriendRequest()}</>
														) : null}
													</>
												)}
											</>
										)}
									</>
								)}
								{(isFriend && FriendsData.privacy == "Friends") ||
								FriendsData.privacy == "Everyone" ? (
									<>
										{renderResultSummary(questionnaireData[1], FeedbackData)}

										{viewMore
											? renderResultSummary(
													questionnaireData[2],
													ProfessionalFeedbackata
											  )
											: null}
										{renderMoreButton()}
									</>
								) : null}
							</View>
						)}
					</ScrollView>
				</SafeAreaView>
			)}
		</>
	);
};

export default FriendsProfile;

const styles = StyleSheet.create({
	container: {
		flex: 1,
		backgroundColor: COLORS.primary,
		paddingTop: 30,
	},
	userInfoSection: {
		paddingHorizontal: 30,
		marginBottom: 25,
		alignItems: "center",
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
		borderBottomColor: "#dddddd",
		borderBottomWidth: 1,
		borderTopColor: "#dddddd",
		borderTopWidth: 1,
		flexDirection: "row",
		height: 100,
	},
	infoBox: {
		width: "50%",
		alignItems: "center",
		justifyContent: "center",
	},
	infoBoxText: {
		color: COLORS.white,
	},
});
