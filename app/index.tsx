import { useRouter } from "expo-router";
import React from "react";
import { View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Index() {
  const router = useRouter();

  return (
    <SafeAreaView
      style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <View>{/* Your content goes here */}
      <image ={require('../assets/images/876d5bcd43c249af9415a1fe6e5033f9199e90c1.png')} style={{ width: 200, height: 200 }} />
      
      </View>
    </SafeAreaView>
  );
}
