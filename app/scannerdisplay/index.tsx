import { BarCodeScanner } from "expo-barcode-scanner";
import { useRouter } from "expo-router";
import * as SecureStore from "expo-secure-store";
import { LogOut } from "lucide-react-native";
import React, { useState } from "react";
import { Alert, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function ScannerDisplay() {
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);
  const [scanned, setScanned] = useState(false);
  const router = useRouter();

  React.useEffect(() => {
    (async () => {
      const { status } = await BarCodeScanner.requestPermissionsAsync();
      setHasPermission(status === "granted");
    })();
  }, []);

  const handleBarCodeScanned = async ({ data }: { data: string }) => {
    setScanned(true);
    try {
      // Aquí puedes parsear la URL y extraer el ticketId, o enviar la URL completa al backend
      // Por ejemplo, si la URL es https://busgo.app/ticket/123, extrae el 123
      // const ticketId = data.split("/").pop();
      // await fetch(...)
      Alert.alert("QR Escaneado", `URL: ${data}`);
      // Aquí deberías llamar a tu endpoint de validación de ticket
    } catch (err: any) {
      Alert.alert("Error", err.message || "Error al validar ticket");
    }
    setTimeout(() => setScanned(false), 2000); // Permitir escanear otro QR después de 2s
  };

  const handleLogout = async () => {
    await SecureStore.deleteItemAsync("jwt_token");
    router.replace("../auth/login");
  };

  if (hasPermission === null) {
    return (
      <View style={styles.center}>
        <Text>Solicitando permiso de cámara...</Text>
      </View>
    );
  }
  if (hasPermission === false) {
    return (
      <View style={styles.center}>
        <Text>No se tiene acceso a la cámara</Text>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: "#0f172a" }}>
      <View style={styles.header}>
        <Text style={styles.headerText}>Escanear Ticket QR</Text>
        <TouchableOpacity onPress={handleLogout} style={styles.logoutBtn}>
          <LogOut size={24} color="#f87171" />
        </TouchableOpacity>
      </View>
      <View style={styles.scannerContainer}>
        <BarCodeScanner
          onBarCodeScanned={scanned ? undefined : handleBarCodeScanned}
          style={StyleSheet.absoluteFillObject}
        />
        {scanned && (
          <View style={styles.overlay}>
            <Text style={styles.overlayText}>¡Ticket escaneado!</Text>
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#0f172a",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 20,
    backgroundColor: "#1e293b",
    borderBottomWidth: 1,
    borderBottomColor: "#334155",
  },
  headerText: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "bold",
  },
  logoutBtn: {
    padding: 8,
    borderRadius: 8,
    backgroundColor: "#1e293b",
  },
  scannerContainer: {
    flex: 1,
    margin: 20,
    borderRadius: 24,
    overflow: "hidden",
    backgroundColor: "#000",
    justifyContent: "center",
    alignItems: "center",
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(16,185,129,0.7)",
    justifyContent: "center",
    alignItems: "center",
  },
  overlayText: {
    color: "#fff",
    fontSize: 24,
    fontWeight: "bold",
  },
});
