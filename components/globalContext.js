import React, { useState, useEffect, useRef, createContext } from "react";
import * as SecureStore from "expo-secure-store";
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as Notifications from "expo-notifications";
import * as Device from "expo-device";
import navigation from "../navigators/rootNavigation";
// import { logger, sentryTransport } from "react-native-logs";

import Sentry from "./../utils/Sentry";

const Context = createContext();

const Provider = ({ children }) => {
	const NotificationDomain = "https://exp.host/--/api/v2/push/send";
	const ImageDomain = "https://res.cloudinary.com/dz5supgqv/image/upload/v1/";
	const domain = "https://reputableapp.up.railway.app";
	const [isLoggedIn, setIsLoggedIn] = useState(false);
	const [viewedOnboarding, setViewedOnboarding] = useState(false);
	const [userObj, setUserObj] = useState();
	const [darkMode, setDarkMode] = useState(false);
	const [expoPushToken, setExpoPushToken] = useState("");
	const [notification, setNotification] = useState(false);
	const [questionnaireData, setQuestionnaireData] = useState({});
	const [message, setMessage] = useState("");
	const [messageUnreadCount, SetMessageUnreadCount] = useState();
	const [readChanged, setReadChanged] = useState(false);
	const notificationListener = useRef();
	const responseListener = useRef();

	// handle if user already logged in
	useEffect(() => {
		const fetchExistedData = async () => {
			try {
				const userObject = await AsyncStorage.getItem("userObj");
				const LoggedIn = await AsyncStorage.getItem("isLoggedIn");
				const viewedOnboard = await AsyncStorage.getItem("@viewedOnboarding");
				const Token = await AsyncStorage.getItem("ExpoPushToken");
				const NotificationPermission = await AsyncStorage.getItem(
					"NotificationPermission"
				);
				if (viewedOnboard !== null) {
					setViewedOnboarding(viewedOnboard);
				}
				if (userObject !== null) {
					console.log(JSON.parse(userObject));
					let user = JSON.parse(userObject).user;
					setUserObj(JSON.parse(userObject));
					setIsLoggedIn(LoggedIn);
					// Sentry.setUser({ email: userObj?.user?.email });
					console.log(JSON.parse(userObject).user.id);
					if (Token && NotificationPermission === "true") {
						fetch(
							`${domain}/api/store_Notification_token/${
								JSON.parse(userObject).user.id
							}/${Token}`,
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
								console.log("Token stored");
							})
							.catch((error) => {
								console.log(error);
							});
					}
				}
			} catch (error) {
				console.log(error);
			}
		};

		fetchExistedData();
	}, []);

	// Register push notification token
	const registerForPushNotificationsAsync = async () => {
		if (Device.isDevice) {
			const { status: existingStatus } =
				await Notifications.getPermissionsAsync();
			let finalStatus = existingStatus;
			if (existingStatus !== "granted") {
				const { status } = await Notifications.requestPermissionsAsync();
				finalStatus = status;
			}
			if (finalStatus !== "granted") {
				alert("Permission to access notification was denied");
				Sentry.Native.captureMessage(
					"Notification permission is not granted",
					"warning"
				);
				return;
			}
			const token = (
				await Notifications.getExpoPushTokenAsync({
					projectId: "b6d8eae7-b1e3-465b-a807-beec48bc32ab",
				})
			).data;
			console.log("token reg", token.slice(18, -1));
			setExpoPushToken(token.slice(18, -1));

			AsyncStorage.setItem("ExpoPushToken", token.slice(18, -1));
		} else {
			alert("Must use physical device for Push Notifications");
		}

		// if (Platform.OS === 'android') {
		//   Notifications.setNotificationChannelAsync('default', {
		// 	name: 'default',
		// 	importance: Notifications.AndroidImportance.MAX,
		// 	vibrationPattern: [0, 250, 250, 250],
		// 	lightColor: '#77eed8',
		//   });
		// }
	};

	// Handle Notification
	useEffect(() => {
		registerForPushNotificationsAsync();
		notificationListener.current =
			Notifications.addNotificationReceivedListener((notification) => {
				setNotification(notification);
			});

		responseListener.current =
			Notifications.addNotificationResponseReceivedListener((response) => {
				const data = response.notification.request.content.data.data;

				console.log(data);
				{
					data?.sender
						? navigation.navigate(data?.screen, { recipient: data?.sender })
						: navigation.navigate(data);
				}
			});

		// return () => {
		// 	Notifications.removeNotificationSubscription(
		// 		notificationListener.current
		// 	);
		// 	Notifications.removeNotificationSubscription(responseListener.current);
		// };
		// componentDidMount();
	}, []);

	const setToken = async (token) => {
		try {
			await SecureStore.setItemAsync("token", JSON.stringify(token));
		} catch (error) {
			console.log("Error storing token: ", error);
		}
	};

	// Handle stored data

	async function handleStoredData() {
		try {
			const Questionnaire = await AsyncStorage.getItem("questionnaire");

			// console.log(StoredCatagory);
			if (Questionnaire !== null) {
				// We have data!!
				setQuestionnaireData(JSON.parse(Questionnaire));
				// console.log(JSON.parse(Questionnaire).questions);
			}
		} catch (error) {
			// Error retrieving data
		}
	}

	// Fetch new questionnaire data
	async function initCatagories() {
		console.log("Fetching Data");
		await fetch(`${domain}/api/QuestionnareData/`, {
			method: "GET",
		})
			.then((res) => {
				if (res.ok) {
					return res.json();
				} else {
					throw res.json();
				}
			})
			.then((json) => {
				console.log("questionnaireData Fetched");
				if (json) {
					setQuestionnaireData(json);
					AsyncStorage.setItem("questionnaire", JSON.stringify(json));
				}
			})
			.catch((error) => {
				console.log("questionnare");
			});
	}

	useEffect(() => {
		handleStoredData();
		initCatagories();
	}, []);

	const globalContext = {
		domain,
		isLoggedIn,
		setIsLoggedIn,
		userObj,
		setUserObj,
		setToken,
		NotificationDomain,
		expoPushToken,
		questionnaireData,
		setMessage,
		message,
		ImageDomain,
		setViewedOnboarding,
		viewedOnboarding,
		SetMessageUnreadCount,
		messageUnreadCount,
		// log,
		readChanged,
		setReadChanged,
	};

	return <Context.Provider value={globalContext}>{children}</Context.Provider>;
};

export { Context, Provider };
