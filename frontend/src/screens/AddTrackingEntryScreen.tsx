import React, { useState } from 'react';
import { View, StyleSheet, Text, TextInput, ScrollView, SafeAreaView, Alert } from 'react-native';
import { Colors } from '../constants/Colors';
import { CustomButton } from '../components/CustomButton';
import { useTracking } from '../context/TrackingContext';

export const AddTrackingEntryScreen = ({ navigation }: any) => {
  const { addEntry } = useTracking();
  const [day, setDay] = useState('');
  const [awake, setAwake] = useState('');
  const [asleep, setAsleep] = useState('');

  const handleSave = () => {
    if (!day || !awake || !asleep) {
      Alert.alert('Hata', 'Lütfen tüm alanları doldurun.');
      return;
    }
    
    addEntry({ day, awake, asleep });
    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.formContainer}>
          <Text style={styles.label}>Gün</Text>
          <TextInput
            style={styles.input}
            value={day}
            onChangeText={setDay}
            placeholder="Örn: 1"
            keyboardType="numeric"
          />
          
          <Text style={styles.label}>Uyanıkken Kaçırılan</Text>
          <TextInput
            style={styles.input}
            value={awake}
            onChangeText={setAwake}
            placeholder="Örn: 0"
            keyboardType="numeric"
          />
          
          <Text style={styles.label}>Uyurken Kaçırılan</Text>
          <TextInput
            style={styles.input}
            value={asleep}
            onChangeText={setAsleep}
            placeholder="Örn: 0"
            keyboardType="numeric"
          />
          
          <CustomButton
            title="Kaydet"
            onPress={handleSave}
            variant="primary"
            style={styles.saveButton}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  scrollContent: {
    padding: 24,
  },
  formContainer: {
    marginTop: 10,
  },
  label: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.text,
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    marginBottom: 24,
    backgroundColor: '#F9F9F9',
  },
  saveButton: {
    marginTop: 12,
  },
});
