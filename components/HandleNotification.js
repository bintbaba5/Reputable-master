import { StyleSheet, Text, View } from "react-native";
import React from "react";
import { useEffect } from "react";

const HandleNotification = (title, body, Token, data) => {
  if (Token) {
    for (let i = 0; i < Token.length; i++) {
      let Notificationbody = JSON.stringify({
        to: `ExponentPushToken[${Token[i].token}]`,
        title: title,
        body: body,
        data: data,
      });

      fetch("https://exp.host/--/api/v2/push/send", {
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

export default HandleNotification;

const styles = StyleSheet.create({});
