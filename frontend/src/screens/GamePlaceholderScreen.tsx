import React from 'react';
import { View, StyleSheet, Text, SafeAreaView } from 'react-native';
import { Colors } from '../constants/Colors';
import { Ionicons } from '@expo/vector-icons';

export const GamePlaceholderScreen = ({ route }: any) => {
  const { title } = route.params;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Ionicons name="game-controller-outline" size={100} color={Colors.buttonBlue} />
        <Text style={styles.gameTitle}>{title}</Text>
        <Text style={styles.placeholderText}>Oyun yakında eklenecek</Text>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
  },
  gameTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Colors.text,
    marginTop: 24,
    marginBottom: 8,
    textAlign: 'center',
  },
  placeholderText: {
    fontSize: 18,
    color: Colors.mediumGray,
    textAlign: 'center',
  },
});
