import { useState, useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Accelerometer, Gyroscope } from 'expo-sensors';

export default function SensorsComponent() {
  const [accelerometer, setAccelerometer] = useState({ x: 0, y: 0, z: 0 });
  const [gyroscope, setGyroscope] = useState({ x: 0, y: 0, z: 0 });

  useEffect(() => {
    Accelerometer.setUpdateInterval(500);
    const accelSub = Accelerometer.addListener(setAccelerometer);

    Gyroscope.setUpdateInterval(500);
    const gyroSub = Gyroscope.addListener(setGyroscope);

    return () => {
      accelSub.remove();
      gyroSub.remove();
    };
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Sensores de Movimento</Text>

      <View style={styles.sensorBox}>
        <Text style={styles.sensorTitle}>Acelerômetro</Text>
        <Text>X: {accelerometer.x.toFixed(4)}</Text>
        <Text>Y: {accelerometer.y.toFixed(4)}</Text>
        <Text>Z: {accelerometer.z.toFixed(4)}</Text>
      </View>

      <View style={styles.sensorBox}>
        <Text style={styles.sensorTitle}>Giroscópio</Text>
        <Text>X: {gyroscope.x.toFixed(4)}</Text>
        <Text>Y: {gyroscope.y.toFixed(4)}</Text>
        <Text>Z: {gyroscope.z.toFixed(4)}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, justifyContent: 'center' },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 20, textAlign: 'center' },
  sensorBox: { padding: 15, marginBottom: 15, backgroundColor: '#f0f0f0', borderRadius: 10 },
  sensorTitle: { fontSize: 16, fontWeight: 'bold', marginBottom: 8 },
});
