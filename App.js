import { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import ImagePickerComponent from './ImagePickerComponent';
import ContactsComponent from './ContactsComponent';
import LocationComponent from './LocationComponent';
import SensorsComponent from './SensorsComponent';

const MENU_ITEMS = [
  { id: 'gallery', label: 'Galeria e Câmera', icon: '📷' },
  { id: 'contacts', label: 'Contatos', icon: '👥' },
  { id: 'location', label: 'Geolocalização', icon: '📍' },
  { id: 'sensors', label: 'Sensores', icon: '📱' },
];

const COMPONENTS = {
  gallery: ImagePickerComponent,
  contacts: ContactsComponent,
  location: LocationComponent,
  sensors: SensorsComponent,
};

export default function App() {
  const [selected, setSelected] = useState(null);

  const SelectedComponent = selected ? COMPONENTS[selected] : null;

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="auto" />
      {selected ? (
        <View style={styles.screen}>
          <TouchableOpacity onPress={() => setSelected(null)} style={styles.backButton}>
            <Text style={styles.backText}>← Voltar</Text>
          </TouchableOpacity>
          <SelectedComponent />
        </View>
      ) : (
        <View style={styles.menu}>
          <Text style={styles.header}>Recursos Nativos</Text>
          {MENU_ITEMS.map((item) => (
            <TouchableOpacity
              key={item.id}
              style={styles.menuItem}
              onPress={() => setSelected(item.id)}
            >
              <Text style={styles.menuIcon}>{item.icon}</Text>
              <Text style={styles.menuLabel}>{item.label}</Text>
            </TouchableOpacity>
          ))}
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  screen: { flex: 1, paddingTop: 10 },
  menu: { flex: 1, justifyContent: 'center', padding: 30 },
  header: { fontSize: 28, fontWeight: 'bold', textAlign: 'center', marginBottom: 30 },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 18,
    marginBottom: 12,
    backgroundColor: '#f5f5f5',
    borderRadius: 12,
  },
  menuIcon: { fontSize: 28, marginRight: 15 },
  menuLabel: { fontSize: 18, fontWeight: '500' },
  backButton: { padding: 15 },
  backText: { fontSize: 16, color: '#007AFF' },
});
