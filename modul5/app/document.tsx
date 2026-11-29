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
            4.2 PICK DOCUMENT BUTTON
            4.3 DOCUMENT INFORMATION (IF ANY)
                5.1 DOCUMENT INFORMATION MAIN VIEW COMPONENT
                    6.1 FILE NAME
                    6.2 FILE SIZE
                    6.3 FILE MIME TYPE
                    6.4 FILE URI
1.3 STYLESHEET SECTION
================================================
*/

// 1.1 IMPORTS SECTION
import { useState } from "react";
import { View, Text, Pressable, StyleSheet } from "react-native";
import * as DocumentPicker from "expo-document-picker";

// 1.2 EXPORT DEFAULT FUNCTION
export default function DocumentScreen() {
  // 2.1 STATE SECTION
  const [document, setDocument] =
    useState<DocumentPicker.DocumentPickerAsset | null>(null);

  // 2.2 FUNCTION SECTION (CODELAB 2)
  async function pickDocument() {
    const result = await DocumentPicker.getDocumentAsync({});
    if (!result.canceled) {
      setDocument(result.assets[0]);
    }
  }

  // 2.3 MAIN RENDER SECTION
  return (
    // 3.1 MAIN VIEW COMPONENT
    <View style={styles.container}>
      {/* 4.1 PAGE TITLE */}
      <Text style={styles.title}>Document Access</Text>

      {/* 4.2 PICK DOCUMENT BUTTON */}
      <Pressable style={styles.button} onPress={pickDocument}>
        <Text style={styles.buttonText}>Pilih Dokumen</Text>
      </Pressable>

      {/* 4.3 DOCUMENT INFORMATION (IF ANY) */}
      {document && (
        // 5.1 DOCUMENT INFORMATION MAIN VIEW COMPONENT
        <View style={styles.result}>
          {/* 6.1 FILE NAME */}
          <Text style={styles.label}>Nama File</Text>
          <Text style={styles.value}>{document.name}</Text>

          {/* 6.2 FILE SIZE */}
          <Text style={styles.label}>Ukuran</Text>
          <Text style={styles.value}>
            {document.size ? `${document.size} bytes` : "Tidak diketahui"}
          </Text>

          {/* 6.3 FILE MIME TYPE */}
          <Text style={styles.label}>MIME Type</Text>
          <Text style={styles.value}>
            {document.mimeType ?? "Tidak diketahui"}
          </Text>

          {/* 6.4 FILE URI */}
          <Text style={styles.label}>URI</Text>
          <Text style={styles.uri}>{document.uri}</Text>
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
  uri: {
    fontSize: 12,
    color: "#333",
    marginTop: 2,
  },
});
