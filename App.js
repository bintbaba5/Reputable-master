import React, { useState, useEffect } from "react";
// import LogRocket from "@logrocket/react-native";
import { NavigationContainer } from "@react-navigation/native";
import { View } from "react-native";
import RootStack from "./navigators/RootStack";
import { Provider } from "./components/globalContext";
import * as Notifications from "expo-notifications";
import { checkConnection } from "./functions";
import NoConnectionScreen from "./components/NoConnection";
import { navigationRef } from "./navigators/rootNavigation";

Notifications.setNotificationHandler({
	handleNotification: async () => ({
		shouldShowAlert: true,
		shouldPlaySound: false,
		shouldSetBadge: false,
	}),
});

function App() {
	const [connectStatus, setConnectStatus] = useState(true);

	checkConnection().then((result) => {
		setConnectStatus(result);
	});
	return connectStatus ? (
		<Provider>
			<View style={{ flex: 1 }}>
				<NavigationContainer ref={navigationRef}>
					<RootStack />
				</NavigationContainer>
			</View>
		</Provider>
	) : (
		<NoConnectionScreen onCheck={checkConnection} />
	);
}
export default App;
