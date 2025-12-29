import { CameraView as ExpoCamera } from "expo-camera";
import { StyleSheet } from "react-native";

export default function CameraView() {
  return <ExpoCamera style={StyleSheet.absoluteFill} />;
}