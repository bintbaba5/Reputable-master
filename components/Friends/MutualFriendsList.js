import {
	Image,
	ScrollView,
	StyleSheet,
	Text,
	View,
	TouchableWithoutFeedback,
	TouchableOpacity,
} from "react-native";
import React from "react";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";
import { COLORS, SIZES, icons } from "../../constants";

const MutualFriendsList = ({
	navigation,
	setMutualFriendsModal,
	MutualFriendsModal,
	MutualFriends,
}) => {
	function MutualFriendsModalItem(item) {
		return (
			<View key={item.id}>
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
					onPress={() => {
						navigation.navigate("FriendsProfile", {
							FriendsData: item,
						}),
							setMutualFriendsModal(!MutualFriendsModal);
					}}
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
									: require("./../../assets/profile-pic.jpeg")
							}
							style={{
								width: 40,
								height: 40,
								borderRadius: 40 / 2,
							}}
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
						top: 10,
						right: 10,
						flexDirection: "row",
						// alignSelf: "flex-end",
					}}
				>
					<View style={{ alignItems: "center", justifyContent: "center" }}>
						<TouchableOpacity
							style={{
								justifyContent: "center",
								alignItems: "center",
								height: 50,
								width: 60,
								backgroundColor: COLORS.primary,
								borderRadius: 10,
							}}
							onPress={() => {
								navigation.navigate("GiveFeedback", {
									receiver: item,
								}),
									setMutualFriendsModal(!MutualFriendsModal);
							}}
						>
							<View
								style={{
									flexDirection: "row",
									height: 40,
									justifyContent: "center",
									alignItems: "center",
								}}
							>
								<Image
									source={icons.feedback}
									style={{
										width: 30,
										height: 30,
										tintColor: COLORS.white,
									}}
								/>
							</View>
						</TouchableOpacity>
					</View>
				</View>
			</View>
		);
	}
	return (
		<TouchableOpacity
			style={{
				flex: 1,
				padding: 10,
				justifyContent: "center",
				alignItems: "center",
				marginTop: "20%",
				// opacity: 0.9,
				elevation: 8,
			}}
			activeOpacity={1}
			onPressOut={() => {
				setMutualFriendsModal(false);
			}}
		>
			<View
				style={{
					position: "absolute",
					top: -40,
					right: 15,
					flexDirection: "row",
					alignSelf: "flex-end",
					justifyContent: "space-evenly",
				}}
			>
				<TouchableOpacity
					style={{
						justifyContent: "center",
						alignItems: "center",

						backgroundColor: COLORS.white,
						borderRadius: 10,
					}}
					onPress={() => {
						setMutualFriendsModal(!MutualFriendsModal);
					}}
				>
					<View
						style={{
							flexDirection: "row",
							height: 40,
							width: 40,
							justifyContent: "center",
							alignItems: "center",
						}}
					>
						<Icon name="close" color={COLORS.black} size={20} />
					</View>
				</TouchableOpacity>
			</View>
			<ScrollView directionalLockEnabled={true} contentContainerStyle={{}}>
				<TouchableWithoutFeedback>
					<View
						style={{
							flex: 1,
							width: SIZES.mobileWidth * 0.9,
						}}
					>
						{/* <FlatList
                  data={MutualFriends}
                  keyExtractor={({ id }, index) => id}
                  contentContainerStyle={{ padding: 10 }}
                  // ItemSeparatorComponent={ItemSeparatorView}
                  renderItem={MutualFriendsModalItem}
                /> */}
						{MutualFriends.map((item, index) => MutualFriendsModalItem(item))}
					</View>
				</TouchableWithoutFeedback>
			</ScrollView>
		</TouchableOpacity>
	);
};

export default MutualFriendsList;

const styles = StyleSheet.create({});
