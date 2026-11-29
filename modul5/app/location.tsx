/*
================================================
TABLE OF CONTENTS
1.1 IMPORTS SECTION
1.2 EXPORT DEFAULT FUNCTION
    2.1 STATE SECTION
    2.2 FUNCTION SECTION
    2.3 MAIN RENDER SECTION
        3.1 MAIN VIEW COMPONENT
            4.1 PAGE TITLE
            4.2 GET LOCATION BUTTON
            4.3 LOCATION RESULTS (IF ANY)
                5.1 LOCATION RESULTS MAIN VIEW COMPONENT
                    6.1 LATITUDE
                    6.2 LONGITUDE
                    6.3 ACCURACY
1.3 STYLESHEET SECTION
================================================
*/

// 1.1 IMPORTS SECTION
import { useState } from "react";
import { View, Text, Pressable, StyleSheet, Alert } from "react-native";
import * as Location from "expo-location";

// 1.2 EXPORT DEFAULT FUNCTION
export default function LocationScreen() {
  // 2.1 STATE SECTION
  const [location, setLocation] = useState<Location.LocationObject | null>(
    null
  );

  // 2.2 FUNCTION SECTION (CODELAB 1)
  async function getLocation() {
    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== "granted") {
      Alert.alert("Permission Denied", "Akses lokasi ditolak oleh pengguna.");
      return;
    }

    const currentLocation = await Location.getCurrentPositionAsync({});
    setLocation(currentLocation);
  }

  // 2.3 MAIN RENDER SECTION
  return (
    // 3.1 MAIN VIEW COMPONENT
    <View style={styles.container}>
      {/* 4.1 PAGE TITLE */}
      <Text style={styles.title}>Location / GPS</Text>

      {/* 4.2 GET LOCATION BUTTON */}
      <Pressable style={styles.button} onPress={getLocation}>
        <Text style={styles.buttonText}>Ambil Lokasi</Text>
      </Pressable>

      {/* 4.3 LOCATION RESULTS (IF ANY) */}
      {location && (
        // 5.1 LOCATION RESULTS MAIN VIEW COMPONENT
        <View style={styles.result}>
          {/* 6.1 LATITUDE */}
          <Text style={styles.label}>Latitude</Text>
          <Text style={styles.value}>{location.coords.latitude}</Text>

          {/* 6.2 LONGITUDE */}
          <Text style={styles.label}>Longitude</Text>
          <Text style={styles.value}>{location.coords.longitude}</Text>

          {/* 6.3 ACCURACY */}
          <Text style={styles.label}>Accuracy</Text>
          <Text style={styles.value}>
            {location.coords.accuracy !== null
              ? `${location.coords.accuracy} meter`
              : "Tidak diketahui"}
          </Text>
        </View>
      )}
    </View>
  );
}

// 1.3 STYLESHEET SECTION
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: "#f8f9fa",
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 20,
    color: "#111",
  },
  button: {
    backgroundColor: "#222",
    padding: 16,
    borderRadius: 10,
    marginBottom: 24,
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
    textAlign: "center",
  },
  result: {
    backgroundColor: "#eceef1",
    padding: 18,
    borderRadius: 12,
  },
  label: {
    fontSize: 13,
    color: "#555",
    marginTop: 8,
  },
  value: {
    fontSize: 16,
    fontWeight: "700",
    color: "#111",
    marginBottom: 4,
  },
});
