import { StyleSheet, Text, View } from "react-native";
import React from "react";
import { TouchableOpacity } from "react-native";
import CircularProgress from "react-native-circular-progress-indicator";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";
import { COLORS } from "../constants";
import { Modal } from "react-native";

const CircularProgressDetail = ({ category, subCategoryAverage }) => {
	console.log(category);
	return (
		<View style={{ flex: 1 }}>
			<Modal animationType="slide" transparent={true}>
				<View
					style={{
						flexDirection: "row",
						flexWrap: "wrap",
						alignSelf: "center",
						justifyContent: "space-evenly",
					}}
				>
					{category?.subcategory.map((item, index) => {
						return (
							<View
								key={item.id}
								style={{ flexDirection: "row", width: "50%" }}
							>
								<TouchableOpacity
									key={item.id}
									style={{ padding: 5 }}
									onPress={() => {
										Alert.alert(item.title, item.description, [
											{
												text: "OK",
												onPress: () => console.log("OK Pressed"),
											},
										]);
									}}
								>
									<CircularProgress
										value={subCategoryAverage[index]}
										radius={420 / 5}
										// radius={SIZES.mobileWidth / 5}
										duration={2000}
										progressValueColor={"black"}
										// maxValue={200}
										title={item.title}
										titleColor={item.color}
										titleStyle={{ fontSize: 15, fontWeight: "bold" }}
										valueSuffix={"%"}
										activeStrokeColor={item.color}
										inActiveStrokeColor={"lightgray"}
										inActiveStrokeWidth={6}
										progressValueFontSize={27}
									/>
								</TouchableOpacity>
							</View>
						);
					})}
				</View>
				<View style={{ flexDirection: "row", marginBottom: 10 }}>
					<Icon name="information-variant" size={20} />
					<Text
						style={{
							fontSize: 14,
							color: COLORS.black,
							// padding: 10,
						}}
					>
						Click The circle for Description
					</Text>
				</View>
			</Modal>
		</View>
	);
};

export default CircularProgressDetail;

const styles = StyleSheet.create({});
