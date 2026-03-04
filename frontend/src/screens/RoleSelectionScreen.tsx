import React from 'react';
import { View, StyleSheet, Image, Text, SafeAreaView, Dimensions } from 'react-native';
import { Colors } from '../constants/Colors';
import { CustomButton } from '../components/CustomButton';

const { width } = Dimensions.get('window');

export const RoleSelectionScreen = ({ navigation }: any) => {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={styles.mascotContainer}>
          <Image
            source={{ uri: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/document-uploads/indir-2-1772566063231.jpeg' }}
            style={styles.mascot}
            resizeMode="contain"
          />
        </View>
        
        <View style={styles.buttonGroup}>
          <CustomButton
            title="Ebeveyn"
            onPress={() => navigation.navigate('MainApp', { role: 'Ebeveyn' })}
            variant="primary"
          />
          <CustomButton
            title="Çocuk"
            onPress={() => navigation.navigate('MainApp', { role: 'Çocuk' })}
            variant="primary"
          />
        </View>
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
    paddingHorizontal: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  mascotContainer: {
    marginBottom: 50,
    alignItems: 'center',
    justifyContent: 'center',
  },
  mascot: {
    width: width * 0.7,
    height: width * 0.7,
  },
  buttonGroup: {
    width: '100%',
    paddingHorizontal: 20,
  },
});
