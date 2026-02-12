import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import React from 'react';
import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const ScheduleScreen = () => {
  const navigation = useNavigation();

  const handleBack = () => {
    navigation.goBack();
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      {/* Header con botón de retroceso */}
      <View className="flex-row justify-between items-center px-6 py-4 border-b border-gray-200">
        <TouchableOpacity
          onPress={handleBack}
          className="w-8 h-8 justify-center items-center"
        >
          <Ionicons name="arrow-back" size={24} color="#3b82f6" />
        </TouchableOpacity>
        <Text className="text-xl font-work-black text-primary text-center flex-1">
          Sucursales y Horarios
        </Text>
        <View className="w-8" /> {/* Espacio para mantener simetría */}
      </View>

      <ScrollView className="flex-1 px-6 py-4">
        {/* Morón */}
        <View className="mb-6">
          <Text className="text-xl font-work-black text-primary mb-2">
            Morón
          </Text>
          <Text className="text-lg font-work-medium text-gray-800 mb-1">
            Mendoza 850
          </Text>
          <Text className="text-lg font-work-medium text-gray-800 mb-2">
            (011)-4658-4990/91/92
          </Text>
          <Text className="text-base font-work-light text-gray-600">
            Lun a Sab de 08:00 a 18:00 hs.
          </Text>
        </View>

        <View className="border-t border-gray-300 my-4" />

        {/* Ituzaingó */}
        <View className="mb-6">
          <Text className="text-xl font-work-black text-primary mb-2">
            Ituzaingó
          </Text>
          <Text className="text-lg font-work-medium text-gray-800 mb-1">
            Soler 150
          </Text>
          <Text className="text-lg font-work-medium text-gray-800 mb-2">
            (011)-4661-4990/91/92
          </Text>
          <Text className="text-base font-work-light text-gray-600">
            Lun a Sab de 08:00 a 18:00 hs.
          </Text>
        </View>

        <View className="border-t border-gray-300 my-4" />

        {/* Merlo */}
        <View className="mb-6">
          <Text className="text-xl font-work-black text-primary mb-2">
            Merlo
          </Text>
          <Text className="text-lg font-work-medium text-gray-800 mb-1">
            Av. del Libertador 250
          </Text>
          <Text className="text-lg font-work-medium text-gray-800 mb-2">
            (011)-4623-4990/91/92
          </Text>
          <Text className="text-base font-work-light text-gray-600">
            Lun a Sab de 08:00 a 18:00 hs.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default ScheduleScreen;
