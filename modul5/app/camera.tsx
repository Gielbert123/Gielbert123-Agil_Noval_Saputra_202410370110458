/*
================================================
TABLE OF CONTENTS
1.1 IMPORTS SECTION
1.2 EXPORT DEFAULT FUNCTION
    2.1 STATE SECTION
    2.2 FUNCTION SECTION
    2.3 CONDITIONAL RENDERING
    2.4 MAIN RENDERING
1.3 STYLESHEET SECTION
================================================
*/

// 1.1 IMPORTS SECTION
import { useState } from "react";
import { View, Text, Pressable, StyleSheet } from "react-native";
import { CameraView, CameraType, useCameraPermissions } from "expo-camera";

// 1.2 EXPORT DEFAULT FUNCTION
export default function CameraScreen() {
  // 2.1 STATE SECTION
  const [permission, requestPermission] = useCameraPermissions();
  const [facing, setFacing] = useState<CameraType>("back");

  // 2.2 FUNCTION SECTION (CODELAB 3 - SWITCH CAMERA)
  function toggleCameraFacing() {
    setFacing((current) => (current === "back" ? "front" : "back"));
  }

  // 2.3 CONDITIONAL RENDERING
  if (!permission) {
    return (
      <View style={styles.center}>
        <Text style={styles.title}>Memeriksa permission kamera...</Text>
      </View>
    );
  }

  if (!permission.granted) {
    return (
      <View style={styles.center}>
        <Text style={styles.title}>Aplikasi membutuhkan akses kamera</Text>
        <Pressable style={styles.button} onPress={requestPermission}>
          <Text style={styles.buttonText}>Izinkan Kamera</Text>
        </Pressable>
      </View>
    );
  }

  // 2.4 MAIN RENDERING
  return (
    <View style={styles.container}>
      <CameraView style={styles.camera} facing={facing} />
      <Pressable style={styles.button} onPress={toggleCameraFacing}>
        <Text style={styles.buttonText}>
          Ganti Kamera ({facing === "back" ? "Belakang" : "Depan"})
        </Text>
      </Pressable>
    </View>
  );
}

// 1.3 STYLESHEET SECTION (from module5/code3.ts)
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },

  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
  },

  title: {
    fontSize: 18,
    textAlign: "center",
    marginBottom: 20,
  },

  camera: {
    flex: 1,
    borderRadius: 12,
    overflow: "hidden",
  },

  preview: {
    flex: 1,
    borderRadius: 12,
  },

  button: {
    backgroundColor: "#222",
    padding: 16,
    borderRadius: 10,
    marginTop: 16,
  },

  buttonText: {
    color: "white",
    textAlign: "center",
    fontWeight: "600",
  },
});
