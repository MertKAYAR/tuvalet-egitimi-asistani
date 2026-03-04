import React from 'react';
import { View, StyleSheet, FlatList, Image, Text, TouchableOpacity, SafeAreaView, Dimensions } from 'react-native';
import { Colors } from '../constants/Colors';
import { GamesList } from '../constants/MockData';
import { Card } from '../components/Card';

const { width } = Dimensions.get('window');

export const GamesScreen = ({ navigation }: any) => {
  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={GamesList}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() => navigation.navigate('GamePlaceholder', { title: item.title })}
          >
            <Card style={styles.card}>
              <View style={styles.cardContent}>
                <Image
                  source={{ uri: item.image }}
                  style={styles.image}
                  resizeMode="contain"
                />
                <View style={styles.textContainer}>
                  <Text style={styles.title}>{item.title}</Text>
                </View>
              </View>
            </Card>
          </TouchableOpacity>
        )}
        contentContainerStyle={styles.listContent}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F0F4F8',
  },
  listContent: {
    paddingVertical: 12,
  },
  card: {
    padding: 0,
    overflow: 'hidden',
  },
  cardContent: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
  },
  image: {
    width: 100,
    height: 100,
    backgroundColor: '#F9F9F9',
    borderRadius: 8,
  },
  textContainer: {
    flex: 1,
    paddingLeft: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.text,
  },
});
