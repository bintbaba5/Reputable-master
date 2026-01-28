import { useEffect, useState, useContext } from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import Ionicons from "react-native-vector-icons/Ionicons";
import AnimationLoader from "../components/AnimationLoader";
import { COLORS } from "../constants";
import { HomeScreen, ProfileScreen, FeedBackScreen, Friends } from "../screens";
import { Context } from "./../components/globalContext";
// import Share from 'react-native-share';

// import files from '../assets/filesBase64';
const Tab = createBottomTabNavigator();

export default function TabNavigator({ navigation }) {
	const globalContext = useContext(Context);
	const { domain, userObj, SetMessageUnreadCount, messageUnreadCount } =
		globalContext;
	const [isLoaded, setIsLoaded] = useState(false);
	const timeEnd = () => {
		setTimeout(() => {
			setIsLoaded(true);
		}, 3000);
	};
	timeEnd();
	useEffect(() => {
		function fetchFriends() {
			fetch(`${domain}/api/friends_data/${userObj?.user?.id}`)
				.then((response) => response.json())
				.then((json) => {
					SetMessageUnreadCount(json?.friendMessages);
				})
				.catch((error) => alert("Please check your internet connection"));
		}
		fetchFriends();
	}, []);
	return (
		<>
			{!isLoaded ? (
				<AnimationLoader />
			) : (
				<Tab.Navigator
					screenOptions={({ route }) => ({
						tabBarIcon: ({ focused, color, size }) => {
							let iconName;

							if (route.name === "Home") {
								iconName = focused ? "ios-home" : "ios-home-outline";
							} else if (route.name === "Feedback") {
								iconName = focused ? "bar-chart" : "bar-chart-outline";
							} else if (route.name === "Friends") {
								iconName = focused ? "ios-people" : "ios-people-outline";
							} else if (route.name === "Profile") {
								iconName = focused ? "ios-person" : "ios-person-outline";
							}

							// You can return any component that you like here!
							return <Ionicons name={iconName} size={size} color={color} />;
						},

						tabBarActiveTintColor: COLORS.primary,
						tabBarInactiveTintColor: "gray",
						// headerShown: false,
					})}
				>
					<Tab.Screen
						name="Home"
						component={HomeScreen}
						options={{ headerShown: false }}
					/>
					<Tab.Screen
						name="Feedback"
						component={FeedBackScreen}
						options={{ headerShown: false }}
					/>
					<Tab.Screen
						name="Friends"
						component={Friends}
						options={{
							headerShown: false,
							tabBarBadge: messageUnreadCount == 0 ? null : messageUnreadCount,
						}}
					/>
					<Tab.Screen
						name="Profile"
						component={ProfileScreen}
						options={{ headerShown: false }}
					/>
				</Tab.Navigator>
			)}
		</>
	);
}
