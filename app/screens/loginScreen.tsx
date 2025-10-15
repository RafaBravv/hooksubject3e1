import { useState } from "react";
import { View, Text, TextInput, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import "@/global.css"



type AuthMode = "login" | "signin";

export default function AuthScreen() {
  const router = useRouter();
  const [authMode, setAuthMode] = useState<AuthMode>("login");

  const handleSubmit = () => {
    // Redirigir a otra pantalla (ajusta la ruta según tu estructura)
    router.push('/screens/dashboard');
  };

  return (
    <View className="flex-1 bg-white items-center justify-center px-6">
      <View className="w-full max-w-md">
        <Text className="text-4xl font-bold text-teal-600 mb-8 text-center">
          Bienvenido
        </Text>

        {/* Pestañas de Login/Sign In */}
        <View className="flex-row mb-8 bg-teal-50 rounded-lg p-1">
          <TouchableOpacity
            onPress={() => setAuthMode("login")}
            className={`flex-1 py-3 rounded-lg ${
              authMode === "login" ? "bg-teal-500" : "bg-transparent"
            }`}
          >
            <Text
              className={`text-center font-bold ${
                authMode === "login" ? "text-white" : "text-teal-600"
              }`}
            >
              Iniciar Sesión
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => setAuthMode("signin")}
            className={`flex-1 py-3 rounded-lg ${
              authMode === "signin" ? "bg-teal-500" : "bg-transparent"
            }`}
          >
            <Text
              className={`text-center font-bold ${
                authMode === "signin" ? "text-white" : "text-teal-600"
              }`}
            >
              Registrarse
            </Text>
          </TouchableOpacity>
        </View>

        {/* Formulario de Login */}
        {authMode === "login" && (
          <>
            <View className="mb-6">
              <Text className="text-teal-700 font-semibold mb-2">Email</Text>
              <TextInput
                className="bg-teal-50 border-2 border-teal-300 rounded-lg px-4 py-3 text-teal-900"
                placeholder="tu@email.com"
                placeholderTextColor="#5eead4"
                keyboardType="email-address"
                autoCapitalize="none"
              />
            </View>

            <View className="mb-6">
              <Text className="text-teal-700 font-semibold mb-2">Contraseña</Text>
              <TextInput
                className="bg-teal-50 border-2 border-teal-300 rounded-lg px-4 py-3 text-teal-900"
                placeholder="••••••••"
                placeholderTextColor="#5eead4"
                secureTextEntry
              />
            </View>

            <TouchableOpacity className="mb-6">
              <Text className="text-teal-500 text-right">
                ¿Olvidaste tu contraseña?
              </Text>
            </TouchableOpacity>
          </>
        )}

        {/* Formulario de Sign In */}
        {authMode === "signin" && (
          <>
            <View className="mb-6">
              <Text className="text-teal-700 font-semibold mb-2">Nombre completo</Text>
              <TextInput
                className="bg-teal-50 border-2 border-teal-300 rounded-lg px-4 py-3 text-teal-900"
                placeholder="Juan Pérez"
                placeholderTextColor="#5eead4"
              />
            </View>

            <View className="mb-6">
              <Text className="text-teal-700 font-semibold mb-2">Email</Text>
              <TextInput
                className="bg-teal-50 border-2 border-teal-300 rounded-lg px-4 py-3 text-teal-900"
                placeholder="tu@email.com"
                placeholderTextColor="#5eead4"
                keyboardType="email-address"
                autoCapitalize="none"
              />
            </View>

            <View className="mb-6">
              <Text className="text-teal-700 font-semibold mb-2">Contraseña</Text>
              <TextInput
                className="bg-teal-50 border-2 border-teal-300 rounded-lg px-4 py-3 text-teal-900"
                placeholder="••••••••"
                placeholderTextColor="#5eead4"
                secureTextEntry
              />
            </View>

            <View className="mb-6">
              <Text className="text-teal-700 font-semibold mb-2">Confirmar contraseña</Text>
              <TextInput
                className="bg-teal-50 border-2 border-teal-300 rounded-lg px-4 py-3 text-teal-900"
                placeholder="••••••••"
                placeholderTextColor="#5eead4"
                secureTextEntry
              />
            </View>
          </>
        )}

        <TouchableOpacity 
          onPress={handleSubmit}
          className="bg-teal-500 rounded-lg py-4 shadow-lg"
        >
          <Text className="text-white text-center font-bold text-lg">
            {authMode === "login" ? "Iniciar Sesión" : "Crear Cuenta"}
          </Text>
        </TouchableOpacity>

        {/* Texto alternativo */}
        <View className="mt-6">
          <Text className="text-center text-gray-600">
            {authMode === "login" ? "¿No tienes cuenta? " : "¿Ya tienes cuenta? "}
            <Text
              onPress={() => setAuthMode(authMode === "login" ? "signin" : "login")}
              className="text-teal-500 font-bold"
            >
              {authMode === "login" ? "Regístrate" : "Inicia sesión"}
            </Text>
          </Text>
        </View>
      </View>
    </View>
  );
}