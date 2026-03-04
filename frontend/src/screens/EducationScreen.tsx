import React from 'react';
import { View, StyleSheet, FlatList, SafeAreaView } from 'react-native';
import { Colors } from '../constants/Colors';
import { EducationContent } from '../constants/MockData';
import { AccordionItem } from '../components/AccordionItem';

export const EducationScreen = ({ navigation }: any) => {
  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={EducationContent}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <AccordionItem
            title={item.title}
            onPress={() => navigation.navigate('EducationDetail', item)}
          />
        )}
        contentContainerStyle={styles.listContent}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  listContent: {
    paddingVertical: 12,
  },
});
