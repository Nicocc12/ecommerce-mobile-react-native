import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import React from "react";
import { Image, ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const UserScreen = () => {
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
          Perfil de Usuario
        </Text>
        <View className="w-8" /> {/* Espacio para mantener simetría */}
      </View>

      <ScrollView className="flex-1 px-6">
        <View className="items-center mb-5 mt-2">
          <View className="w-20 h-20 bg-primary rounded-full justify-center items-center mb-3 overflow-hidden">
            <Image
              source={require("../../../assets/images/yo.jpeg")}
              className="w-full h-full"
              resizeMode="cover"
            />
          </View>
          <Text className="text-xl font-work-black text-primary">NC</Text>
        </View>

        <View className="space-y-4">
          <Text className="text-lg font-work-medium text-gray-800">
            Usuario: <Text className="font-work-light">nchiesa</Text>
          </Text>

          <Text className="text-lg font-work-medium text-gray-800">
            Apellido y Nombre:{" "}
            <Text className="font-work-light">Nicolás Chiesa</Text>
          </Text>

          <Text className="text-lg font-work-medium text-gray-800">
            DNI: <Text className="font-work-light">23412233</Text>
          </Text>

          <Text className="text-lg font-work-medium text-gray-800">
            Domicilio:{" "}
            <Text className="font-work-light">Rivadavia 1223, Ituzaingó</Text>
          </Text>

          <Text className="text-lg font-work-medium text-gray-800">
            Teléfono: <Text className="font-work-light">15-2627-5090</Text>
          </Text>

          <Text className="text-lg font-work-medium text-gray-800">
            E-Mail: <Text className="font-work-light">nchiesa0@gmail.com</Text>
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default UserScreen;
