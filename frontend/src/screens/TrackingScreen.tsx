import React from 'react';
import { View, StyleSheet, FlatList, Text, TouchableOpacity, SafeAreaView, ScrollView } from 'react-native';
import { Colors } from '../constants/Colors';
import { Ionicons } from '@expo/vector-icons';
import { useTracking } from '../context/TrackingContext';

export const TrackingScreen = ({ navigation }: any) => {
  const { entries } = useTracking();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.tableHeader}>
        <Text style={[styles.headerText, styles.dayCol]}>Gün</Text>
        <Text style={[styles.headerText, styles.col]}>Uyanıkken</Text>
        <Text style={[styles.headerText, styles.col]}>Uyurken</Text>
      </View>
      <FlatList
        data={entries}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.tableRow}>
            <Text style={[styles.rowText, styles.dayCol]}>{item.day}</Text>
            <Text style={[styles.rowText, styles.col]}>{item.awake}</Text>
            <Text style={[styles.rowText, styles.col]}>{item.asleep}</Text>
          </View>
        )}
        contentContainerStyle={styles.listContent}
      />
      <TouchableOpacity
        style={styles.floatingButton}
        onPress={() => navigation.navigate('AddTrackingEntry')}
      >
        <Ionicons name="add" size={32} color={Colors.white} />
      </TouchableOpacity>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
    padding: 16,
  },
  tableHeader: {
    flexDirection: 'row',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
    backgroundColor: '#F9F9F9',
  },
  headerText: {
    fontWeight: 'bold',
    fontSize: 16,
    color: Colors.text,
    textAlign: 'center',
  },
  tableRow: {
    flexDirection: 'row',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  rowText: {
    fontSize: 16,
    color: Colors.text,
    textAlign: 'center',
  },
  dayCol: {
    width: 60,
  },
  col: {
    flex: 1,
  },
  listContent: {
    paddingBottom: 80,
  },
  floatingButton: {
    position: 'absolute',
    bottom: 24,
    right: 24,
    backgroundColor: Colors.buttonBlue,
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
});
