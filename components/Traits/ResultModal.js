import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Modal,
  Alert,
  Dimensions,
} from "react-native";
import React, { useState, useEffect, useContext } from "react";
import CircularProgress from "react-native-circular-progress-indicator";
import { PieChart } from "react-native-chart-kit";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";
import { COLORS, SIZES } from "../../constants";

const ResultModal = ({
  showDetailScoreModal,
  setShowDetailScoreModal,
  category,
  subCategoryPieChartData,
  subCategoryAverage,
  navigation,
}) => {
  useEffect(() => {
    // console.log(windowWidth);
    // console.log(setShowDetailScoreModal);
    // console.log(category);
    // console.log(subCategoryPieChartData);
    // console.log(subCategoryAverage);
  }, []);
  const showDetailScore = () => {
    setShowDetailScoreModal(true);
  };

  const CircularProgressDetail = () => {
    return (
      <>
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
                    // radius={420 / 5}
                    radius={SIZES.mobileWidth / 5}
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
      </>
    );
  };

  const PieChartDetail = () => {
    return (
      <>
        <TouchableOpacity onPress={() => showDetailScore()}>
          <PieChart
            data={subCategoryPieChartData}
            width={380}
            height={220}
            chartConfig={chartConfig}
            accessor={"Score"}
            backgroundColor={"transparent"}
            paddingLeft={"-35"}
            center={[30, 0]}
            absolute
          />
        </TouchableOpacity>
        <View style={{ flexDirection: "row", marginBottom: 10 }}>
          <Icon name="information-variant" size={20} />
          <Text
            style={{
              fontSize: 14,
              color: COLORS.black,
              // padding: 10,
            }}
          >
            Click The PieChart for detail
          </Text>
        </View>
      </>
    );
  };

  const renderNavigationButtons = () => {
    return (
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          padding: 10,
          width: "100%",
        }}
      >
        <View style={{}}>
          <TouchableOpacity
            onPress={() => navigation.navigate("Home")}
            style={{
              backgroundColor: COLORS.primary,
              padding: 20,
              width: 150,
              // paddingRight: 10,
              borderRadius: 20,
            }}
          >
            <Text
              style={{
                textAlign: "center",
                color: COLORS.white,
                fontSize: 20,
              }}
            >
              Home
            </Text>
          </TouchableOpacity>
        </View>
        <View style={{}}>
          <TouchableOpacity
            onPress={() =>
              navigation.replace("FeedbackResult", {
                CategoryData: category,
              })
            }
            style={{
              backgroundColor: COLORS.black,
              padding: 20,
              width: 150,
              borderRadius: 20,
            }}
          >
            <Text
              style={{
                textAlign: "center",
                color: COLORS.white,
                fontSize: 20,
              }}
            >
              Feedback
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  const chartConfig = {
    backgroundGradientFrom: "#1E2923",
    backgroundGradientFromOpacity: 0,
    backgroundGradientTo: "#08130D",
    backgroundGradientToOpacity: 0.5,
    color: (opacity = 1) => "#1aff92",
    strokeWidth: 3, // optional, default 3
    barPercentage: 0.5,
    useShadowColorFromDataset: false, // optional
  };

  return (
    <View style={{ flex: 1 }}>
      <Modal animationType="slide" transparent={true}>
        <View
          style={{
            flex: 1,
            backgroundColor: COLORS.primary,
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <View
            style={{
              backgroundColor: COLORS.white,
              borderRadius: 20,
              width: "90%",
            }}
          >
            <View
              style={{
                padding: 10,
                alignItems: "center",
              }}
            >
              {!showDetailScoreModal ? (
                <Text style={{ fontSize: 30, fontWeight: "bold" }}>
                  Questionnaire Completed
                </Text>
              ) : null}

              <View
                style={{
                  flexDirection: "row",
                  flexWrap: "wrap",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginVertical: 5,
                }}
              >
                {!showDetailScoreModal ? (
                  <>{PieChartDetail()}</>
                ) : (
                  <>{CircularProgressDetail()}</>
                )}
              </View>
            </View>
            {renderNavigationButtons()}
          </View>
        </View>
      </Modal>
    </View>
  );
};

export default ResultModal;

const styles = StyleSheet.create({});
