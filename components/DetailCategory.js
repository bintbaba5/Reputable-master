import {
	Image,
	SafeAreaView,
	StyleSheet,
	Text,
	View,
	TouchableOpacity,
	ScrollView,
	Dimensions,
} from "react-native";
import React, { useEffect } from "react";
import { SharedElement } from "react-navigation-shared-element";
import { COLORS, icons, SIZES } from "../constants";
import { Octicons } from "@expo/vector-icons";

const DetailCategory = ({ navigation, route }) => {
	const MobileWidth = Dimensions.get("window").width;
	const { item, receiver, notificationToken, introQuestion } = route.params;

	function renderNavBar() {
		return (
			<View
				style={{
					flexDirection: "row",
					paddingTop: 30,
					justifyContent: "space-between",
					alignItems: "flex-end",
					paddingHorizontal: SIZES.padding,
					backgroundColor: COLORS.primary,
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
							height: 17,
							tintColor: COLORS.white,
						}}
					/>
				</TouchableOpacity>
				<TouchableOpacity></TouchableOpacity>
			</View>
		);
	}
	return (
		<SafeAreaView
			style={{
				flex: 1,
				backgroundColor: COLORS.primary,
			}}
		>
			{renderNavBar()}
			<SharedElement id={item.id}>
				<Image
					source={{ uri: `${item.category_pic}` }}
					style={{
						// paddingBottom: 10,
						height: 240,
						tintColor: COLORS.white,
						backgroundColor: COLORS.primary,
					}}
					resizeMode="contain"
				/>
			</SharedElement>
			<View
				style={{
					flex: 1,
					borderTopLeftRadius: 20,
					borderTopRightRadius: 20,
					backgroundColor: COLORS.white,
				}}
			>
				<View style={{ padding: 10 }}>
					<Text
						style={{ fontSize: 30, fontWeight: "bold", color: COLORS.primary }}
					>
						{item.title} Trait
					</Text>
					<Text style={{ fontSize: 16, fontWeight: "500" }}>
						{item.description}
					</Text>
				</View>
				<View
					style={{
						justifyContent: "space-between",
						marginBottom: 70,
					}}
				>
					<ScrollView showsVerticalScrollIndicator={false}>
						<View style={{ marginBottom: 110 }}>
							<View style={{}}>
								<View
									style={{
										flexDirection: "row",
										justifyContent: "space-between",
										paddingTop: 10,
										paddingRight: 10,
										// width: 240,
									}}
								>
									<View
										style={{
											flexDirection: "row",
											justifyContent: "center",
											paddingLeft: 10,
										}}
									>
										<Octicons
											name={"three-bars"}
											size={20}
											color={COLORS.primary}
										/>
										<Text
											style={{
												paddingLeft: 10,
												fontSize: 13,
												color: COLORS.black,
											}}
										>
											{item?.subcategory.length} Subcategories
										</Text>
									</View>
									<View
										style={{ flexDirection: "row", justifyContent: "center" }}
									>
										<Octicons
											name={"question"}
											size={20}
											color={COLORS.primary}
										/>
										<Text
											style={{
												paddingLeft: 10,
												fontSize: 13,
												color: COLORS.black,
												textAlign: "center",
											}}
										>
											{receiver
												? item?.questions.length + introQuestion
												: item?.questions.length}{" "}
											Questions
										</Text>
									</View>
								</View>
								<View style={{ padding: 10 }}>
									{item.subcategory.map((item, index) => {
										return (
											<View
												style={{
													paddingVertical: 5,
													marginTop: 5,
												}}
												key={item.id}
											>
												<View
													style={{
														flexDirection: "row",
													}}
												>
													<Octicons
														name={"ruby"}
														size={20}
														color={item.color}
														style={{
															alignItems: "center",
															justifyContent: "center",
														}}
													/>
													<Text style={{ fontSize: 20, fontWeight: "bold" }}>
														{" "}
														{item.title}
													</Text>
												</View>
												<Text
													style={{
														fontSize: 14,
														fontWeight: "500",
														textAlign: "justify",
													}}
												>
													{item.description}
												</Text>
											</View>
										);
									})}
								</View>
							</View>
						</View>
					</ScrollView>
				</View>
				<View
					style={{
						flex: 1,
						position: "absolute",
						bottom: 0,
						width: "100%",
						// width: MobileWidth - 10,
						padding: 10,
						opacity: 0.9,
					}}
				>
					<TouchableOpacity
						onPress={() => {
							navigation.navigate("Traits", {
								category: item,
								receiver: receiver,
								notificationToken: notificationToken,
							});
						}}
						style={{
							padding: 10,
							backgroundColor: COLORS.primary,
							justifyContent: "center",
							alignItems: "center",
							borderRadius: 5,
							marginVertical: 10,
							height: 60,
						}}
					>
						<Text style={{ color: COLORS.white, fontSize: 26 }}>
							Let's Start
						</Text>
					</TouchableOpacity>
				</View>
			</View>
		</SafeAreaView>
	);
};

export default DetailCategory;

const styles = StyleSheet.create({});
