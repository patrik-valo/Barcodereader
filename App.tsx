
import { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import {
  CameraView,
  useCameraPermissions,
  BarcodeScanningResult,
} from 'expo-camera';

export default function App() {
  const [permission, requestPermission] = useCameraPermissions();
  const [barcode, setBarcode] = useState<string | null>(null);
  const [scanned, setScanned] = useState(false);

  const handleBarcodeScanned = (result: BarcodeScanningResult) => {
    setBarcode(result.data);
    setScanned(true);
  };

  if (!permission) {
    return <View style={styles.container} />;
  }

  if (!permission.granted) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Barcode Scanner</Text>
        <Text style={styles.description}>
          Camera permission is required to scan barcodes.
        </Text>
        <TouchableOpacity
          style={styles.button}
          onPress={requestPermission}
        >
          <Text style={styles.buttonText}>Allow Camera</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Barcode Scanner</Text>

      <Text style={styles.description}>
        Point your camera at an EAN barcode
      </Text>

      {!scanned ? (
        <CameraView
          style={styles.camera}
          facing="back"
          barcodeScannerSettings={{
            barcodeTypes: ['ean13', 'ean8'],
          }}
          onBarcodeScanned={handleBarcodeScanned}
        />
      ) : (
        <View style={styles.resultContainer}>
          <Text style={styles.resultTitle}>Barcode:</Text>
          <Text style={styles.result}>{barcode}</Text>
        </View>
      )}

      {scanned && (
        <TouchableOpacity
          style={styles.button}
          onPress={() => {
            setBarcode(null);
            setScanned(false);
          }}
        >
          <Text style={styles.buttonText}>SCAN AGAIN</Text>
        </TouchableOpacity>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  description: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 25,
  },
  camera: {
    width: '100%',
    height: 400,
    borderRadius: 12,
    overflow: 'hidden',
  },
  resultContainer: {
    width: '100%',
    minHeight: 200,
    backgroundColor: '#ffffff',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  resultTitle: {
    fontSize: 22,
    marginBottom: 15,
  },
  result: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#222222',
  },
  button: {
    backgroundColor: '#2196f3',
    paddingVertical: 15,
    paddingHorizontal: 35,
    borderRadius: 8,
    marginTop: 25,
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  }, 
}); 
