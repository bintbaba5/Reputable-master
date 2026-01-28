import React, { useContext, useEffect, useState } from "react";
import { Context } from "./../components/globalContext";
import { createSharedElementStackNavigator } from "react-navigation-shared-element";
import TabNavigator from "./../navigators/TabNavigator";
import EditProfile from "../components/EditProfile";
import DetailCategory from "../components/DetailCategory";
import FeedbackResult from "../components/Feedback/FeedbackResult";
import { FeedbackLogs } from "../components/Feedback";
import {
	FeedbackGiven,
	FeedbackRecieved,
	ForgotPassword,
	GiveFeedback,
	Login,
	SettingsScreen,
	Signup,
	Traits,
	Chat,
} from "../screens";
import {
	FriendRequest,
	FriendsList,
	FriendsProfile,
} from "../components/Friends";
import Onboarding from "../components/Onboarding/Onboarding";
import { EnterOtp, ResetPassword } from "../components/OTP";
import AnimationLoader from "../components/AnimationLoader";
const Stack = createSharedElementStackNavigator();

const RootStack = () => {
	const globalContext = useContext(Context);
	const { isLoggedIn, userObj, viewedOnboarding } = globalContext;
	const [isLoaded, setIsLoaded] = useState(false);

	const timeEnd = () => {
		setTimeout(() => {
			setIsLoaded(true);
		}, 3000);
	};

	useEffect(() => {
		timeEnd();
	}, []);

	return (
		<>
			{!isLoaded ? (
				<AnimationLoader />
			) : (
				<Stack.Navigator
					initialRouteName="Onboarding"
					screenOptions={{ headerShown: false }}
				>
					{!viewedOnboarding ? (
						<>
							<Stack.Screen name="Onboarding" component={Onboarding} />
							<Stack.Screen name="Login" component={Login} />
						</>
					) : (
						<>
							{!isLoggedIn || !userObj ? (
								<>
									<Stack.Screen name="Login" component={Login} />

									<Stack.Screen name="Signup" component={Signup} />
									<Stack.Screen
										name="ResetPassword"
										component={ResetPassword}
									/>
									<Stack.Screen
										name="ForgotPassword"
										component={ForgotPassword}
									/>

									<Stack.Screen name="EnterOtp" component={EnterOtp} />
								</>
							) : (
								<>
									<Stack.Screen name="TabNavigator" component={TabNavigator} />
									<Stack.Screen name="GiveFeedback" component={GiveFeedback} />

									<Stack.Screen name="Traits" component={Traits} />
									<Stack.Screen
										name="FeedbackRecieved"
										component={FeedbackRecieved}
									/>
									<Stack.Screen
										name="FeedbackGiven"
										component={FeedbackGiven}
									/>

									<Stack.Screen
										name="FeedbackResult"
										component={FeedbackResult}
									/>
									<Stack.Screen
										name="FriendsProfile"
										component={FriendsProfile}
									/>
									{/* <Stack.Screen name="Friend" component={FriendsScreen} /> */}
									<Stack.Screen
										name="FriendRequest"
										component={FriendRequest}
									/>
									<Stack.Screen name="Settings" component={SettingsScreen} />
									<Stack.Screen name="FeedbackLogs" component={FeedbackLogs} />
									<Stack.Screen name="EditProfile" component={EditProfile} />
									<Stack.Screen name="FriendsList" component={FriendsList} />
									<Stack.Screen name="Chat" component={Chat} />

									<Stack.Screen
										name="Detail"
										component={DetailCategory}
										sharedElements={(route) => {
											return [route.params.item.id];
										}}
									/>
								</>
							)}
						</>
					)}
				</Stack.Navigator>
			)}
		</>
	);
};

export default RootStack;
