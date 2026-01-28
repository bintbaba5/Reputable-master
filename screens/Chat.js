import React, { useCallback, useEffect, useState, useContext } from "react";
import { Bubble, GiftedChat, InputToolbar } from "react-native-gifted-chat";
import {
	Image,
	Platform,
	Pressable,
	ScrollView,
	StyleSheet,
	Text,
	TouchableOpacity,
	TouchableWithoutFeedback,
	View,
} from "react-native";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";
import { Entypo } from "@expo/vector-icons";
import EmojiPicker from "rn-emoji-keyboard";
import { Context } from "../components/globalContext";
import { COLORS } from "../constants";

import Navbar from "../components/NavBar";
import HandleNotification from "../components/HandleNotification";
import * as Clipboard from "expo-clipboard";
import { Modal } from "react-native";
import ActionSheet, {
	SheetProvider,
	registerSheet,
	SheetManager,
	SheetProps,
} from "react-native-actions-sheet";
import { DeleteMesssage, fetchMessage } from "../components/Chat/ChatUtils";
import Moment from "moment";
import Sentry from "../utils/Sentry";
export default function Chat({ navigation, route }) {
	const { recipient } = route.params;
	const globalContext = useContext(Context);
	const { domain, userObj, setReadChanged } = globalContext;
	const [isOpen, setIsOpen] = React.useState(false);
	const [notificationToken, setNotificationToken] = useState([]);
	let notifyToken = [];
	let messageLength = [];
	const roomName =
		userObj?.detail?.id < recipient?.id
			? `${userObj?.detail?.id}_${recipient.id}`
			: `${recipient.id}_${userObj?.detail?.id}`;
	const ws = new WebSocket(
		`wss://reputableapp.up.railway.app/ws/${userObj?.detail?.id}/${recipient.id}/${roomName}/`
	);
	const [messages, setMessages] = useState([]);
	const [msgText, setMsgText] = useState();
	const [messageData, setMessageData] = useState();
	const [modalVisible, setModalVisible] = useState(false);
	const [selectedMessage, setSelectedMessage] = useState([]);
	// let selectedMessage = {};
	const sender = { ...userObj.detail, user: { ...userObj.user } };

	useEffect(() => {
		ws.onopen = () => {
			// connection opened
			console.log("open");
		};

		ws.onmessage = (e) => {
			// a message was received
			let message = JSON.parse(e.data);

			fetchMessages();
			// console.log("message");
			// console.log(message?.recipient);
			// console.log(userObj.detail.id);
			{
				userObj.detail.id == message?.recipient
					? (markasRead(message?.chatroom, message?.recipient, message?.sender),
					  (messageLength = []))
					: null;
			}
		};

		ws.onerror = (e) => {
			// an error occurred
			console.log("error");
			console.log(e.message);
		};

		ws.onclose = (e) => {
			// connection closed
			console.log("close");
			console.log(e);
		};
		markasRead(roomName, recipient.id, sender.id);
		registerSheet("option-sheet", Options);
	}, [messageData]);

	// load old messages
	function fetchMessages() {
		// let messages = fetchMessage(userObj?.detail?.id, recipient.id, roomName);
		// setMessages(renderMessages(messages));
		fetch(
			`${domain}/chat/api/${userObj?.detail?.id}/${recipient.id}/${roomName}/`
		)
			.then((response) => response.json())
			.then((json) => {
				let Msg = [];
				setMessages(renderMessages(json.message));
			})
			.catch((error) => {
				Sentry.Native.captureException(error),
					alert("Please check your internet connection read");
			});
	}

	function markasRead(chatroom, sender_id, recipient_id) {
		fetch(`${domain}/chat/markread/${chatroom}/${sender_id}/${recipient_id}/`, {
			method: "GET",
		})
			.then((response) => response.json())
			.then((json) => {
				setReadChanged(true);
			})
			.catch((error) => {
				Sentry.Native.captureException(error),
					alert("Please check your internet connection read");
			});
	}

	function handleDeleteMessage(message) {
		DeleteMesssage(message.id);
		fetchMessages();
	}
	useEffect(() => {
		function fetchNotificationToken() {
			fetch(`${domain}/api/get_Notification_token/${recipient?.user?.id}/`, {
				method: "GET",
			})
				.then((res) => {
					if (res.ok) {
						return res.json();
					}
				})
				.then((json) => {
					//   notificationTokenCheck(json.notification_token);
					setNotificationToken(json.notification_token);
					notifyToken = json.notification_token;
				})
				.catch((error) => {
					console.log(error);
				});
		}
		fetchMessages();
		fetchNotificationToken();
	}, []);

	const renderMessages = useCallback(
		(msgs) => {
			//structure for chat library:
			// msg = {
			//   _id: '',
			//   user: {
			//     avatar:'',
			//     name: '',
			//     _id: ''
			//   }
			// }

			return msgs
				? msgs.reverse().map((msg, index) => ({
						...msg,
						_id: index,
						text: msg.body,
						createdAt: msg.sent_at,
						user: {
							_id:
								msg.sender.id === userObj.detail.id
									? userObj.detail.id
									: recipient.id,
							avatar:
								msg.sender.profile_pic === userObj.detail.profile_pic
									? userObj.detail.profile_pic
									: recipient.profile_pic
									? recipient.profile_pic
									: require("../assets/profile-pic.jpeg"),
							name:
								msg.sender.first_name === userObj.user.first_name
									? userObj.user.first_name
									: recipient.user.first_name,
						},
				  }))
				: [];
		},
		[
			userObj.detail.profile_pic,
			userObj.user.first_name,
			recipient.profile_pic,
			recipient.user.first_name,
		]
	);

	const onSend = useCallback(async (msg = []) => {
		//send the msg[0] to the other user
		let maxMessage;
		const data = JSON.stringify({
			body: msg[0].text,
			chatroom: roomName,
			sender: userObj?.detail?.id,
			sender_name: `${userObj.user.first_name} ${userObj.user.last_name}`,
			recipient: recipient.id,
		});
		messageLength = [...messageLength, msg[0].text.length];
		{
			messageLength.length > 4
				? ((maxMessage = messageLength.reduce(
						(partialSum, a) => partialSum + a,
						0
				  )),
				  messageLength.shift())
				: console.log(messageLength);
		}

		{
			msg[0].text.length > 4096 || maxMessage > 20000
				? alert("you have reached the maximum limit")
				: (ws.send(data),
				  setMessages((prevMessages) => GiftedChat.append(prevMessages, msg)));
		}

		HandleNotification(
			`${userObj.user.first_name} ${userObj.user.last_name}`,
			msg[0].text,
			notifyToken,
			{ data: { screen: "Chat", sender: sender } }
		);
	}, []);

	function renderEmoji() {
		return (
			<TouchableOpacity
				style={{
					justifyContent: "center",
					alignItems: "center",
					width: 40,
					height: 40,
				}}
				onPress={() => setIsOpen(!isOpen)}
			>
				<Entypo name="emoji-happy" size={35} color="black" />
			</TouchableOpacity>
		);
	}

	const renderBubble = (props) => {
		const currentMessage = props.currentMessage;

		if (currentMessage && currentMessage?.sender?.id === sender?.id) {
			const isUnread = currentMessage.unread;
			const icon = isUnread ? "✓" : "✓✓";
			return (
				<View>
					<Bubble {...props} />
					<Text
						style={{
							fontSize: 12,
							color: COLORS.lightGray,
							alignSelf: "flex-end",
							marginRight: 10,
							marginBottom: 5,
						}}
					>
						{icon}
					</Text>
				</View>
			);
		}

		return <Bubble {...props} />;
	};

	function renderInputToolbar(props) {
		//Add the extra styles via containerStyle
		return (
			<InputToolbar
				{...props}
				containerStyle={{
					// borderTopWidth: 1.5,
					borderTopColor: "#333",
				}}
			/>
		);
	}

	function onLongPress(context, message) {
		SheetManager.show("option-sheet", { payload: message });
		// const options = ["Copy Text", "Cancel"];
		// const cancelButtonIndex = options.length - 1;
		// context.actionSheet().showActionSheetWithOptions(
		// 	{
		// 		options,
		// 		cancelButtonIndex,
		// 	},
		// 	(buttonIndex) => {
		// 		switch (buttonIndex) {
		// 			case 0:
		// 				Clipboard.setStringAsync(message.body);
		// 				break;
		// 		}
		// 	}
		// );
	}

	function Options(props) {
		let onLongPressOptions = ["Copy", "Detail", "Delete"];
		const options =
			props?.payload?.sender?.id == sender?.id
				? onLongPressOptions
				: onLongPressOptions.slice(0, -1);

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
				onClose={() => SheetManager.hide(props.sheetId)}
			>
				<View style={{ backgroundColor: COLORS.lightGray }}>
					<Text
						style={{
							marginBottom: 10,
							color: "black",
							fontSize: 18,
							textAlign: "center",
						}}
					></Text>
					{options.map((item, key) => (
						<View key={key}>
							<TouchableOpacity
								onPress={() => {
									handleLongPressed(props, item);
								}}
								style={{
									width: "100%",
									backgroundColor: COLORS.white,
									justifyContent: "center",
									alignItems: "center",
									height: 50,
								}}
							>
								{key == onLongPressOptions.length - 1 ? (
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

	function handleLongPressed(props, option) {
		setSelectedMessage(props?.payload);
		{
			option === "Copy"
				? Clipboard.setStringAsync(props?.payload?.body)
				: option == "Forward"
				? console.log(option)
				: option == "Detail"
				? setModalVisible(true)
				: option == "Delete"
				? handleDeleteMessage(props?.payload)
				: null;
		}
		// setSelectedMessage([]);
		SheetManager.hide(props.sheetId);
	}

	function handleShowDetail() {
		return (
			<View style={{ flex: 1, backgroundColor: COLORS.primary }}>
				<Modal
					animationType="fade"
					transparent={true}
					visible={modalVisible}
					onRequestClose={() => setModalVisible(false)}
				>
					<TouchableOpacity
						style={styles.backdropStyle}
						activeOpacity={1}
						onPressOut={() => setModalVisible(false)}
					>
						<View style={styles.modalContainerStyle}>
							<TouchableOpacity
								style={styles.closeButtonStyle}
								onPress={() => setModalVisible(false)}
							>
								<Icon name="close" size={24} color="#333" />
							</TouchableOpacity>
							<ScrollView>
								<View style={styles.messageBodyStyle}>
									<Text style={{ fontSize: 18 }}>{selectedMessage?.body}</Text>
								</View>
							</ScrollView>
							<View style={styles.deliveryInfoStyle}>
								<View style={styles.deliveryTextWrapperStyle}>
									<Icon
										name="clock"
										size={18}
										color="#666"
										style={styles.deliveryIconStyle}
									/>
									<Text style={{ fontSize: 15 }}>
										Delivered at{" "}
										{Moment(selectedMessage?.sent_at).format("LLLL")}
									</Text>
								</View>
							</View>
							<View style={styles.deliveryInfoStyle}>
								<View style={styles.deliveryTextWrapperStyle}>
									<Icon
										name={selectedMessage.unread ? "check" : "check-all"}
										size={30}
										color={
											selectedMessage.unread ? COLORS.gray : COLORS.primary
										}
									/>
									<Text style={{ fontSize: 15 }}> Read</Text>
								</View>
							</View>
						</View>
					</TouchableOpacity>
				</Modal>
			</View>
		);
	}

	return (
		<SheetProvider>
			{modalVisible ? (
				<>{handleShowDetail()}</>
			) : (
				<>
					<View
						style={{
							backgroundColor: COLORS.primary,
							paddingTop: Platform.OS == "ios" ? 30 : 0,
						}}
					>
						<Navbar
							navigation={navigation}
							name={`${recipient?.user?.first_name} ${recipient?.user?.last_name}`}
						/>
					</View>
					<GiftedChat
						messages={messages}
						renderActions={renderEmoji}
						renderInputToolbar={renderInputToolbar}
						onSend={(newMessage) => onSend(newMessage)}
						user={{
							_id: userObj.detail.id,
						}}
						text={msgText}
						onInputTextChanged={(text) => setMsgText(text)}
						messagesContainerStyle={{ backgroundColor: COLORS.primary }}
						onLongPress={(context, message) => onLongPress(context, message)}
						renderBubble={renderBubble}
					/>
					{/* {Platform.OS === "android" && <KeyboardAvoidingView behavior="padding" />} */}

					<EmojiPicker
						onEmojiSelected={(emoji) => setMsgText(msgText + emoji.emoji)}
						open={isOpen}
						onClose={() => setIsOpen(false)}
					/>
				</>
			)}
		</SheetProvider>
	);
}

const styles = StyleSheet.create({
	actionBar: {
		backgroundColor: "#cacaca",
		height: 41,
		width: "100%",
		flexDirection: "row",
		alignItems: "center",
	},
	backdropStyle: {
		flex: 1,
		padding: 10,
		justifyContent: "center",
		alignItems: "center",
		backgroundColor: "rgba(0, 0, 0, 0.5)",
	},

	modalContainerStyle: {
		width: "90%",
		maxHeight: "80%",
		backgroundColor: "#fff",
		borderRadius: 10,
		overflow: "hidden",
	},

	closeButtonStyle: {
		position: "absolute",
		top: 10,
		right: 10,
		padding: 10,
		zIndex: 1,
	},

	messageBodyStyle: {
		flex: 1,
		padding: 20,
	},

	deliveryInfoStyle: {
		flexDirection: "row",
		justifyContent: "space-between",
		alignItems: "center",
		paddingVertical: 10,
		paddingHorizontal: 20,
		backgroundColor: "#f1f1f1",
	},

	deliveryTextWrapperStyle: {
		flexDirection: "row",
		alignItems: "center",
	},

	deliveryIconStyle: {
		marginRight: 5,
	},
});
