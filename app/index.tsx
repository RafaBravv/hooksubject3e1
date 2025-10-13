import { View, Text, TouchableOpacity } from 'react-native'
import React, { useState } from 'react'
import "@/global.css"
import { SafeAreaView } from 'react-native-safe-area-context';

export default function index() {

  const [handle, setHandle] = useState<boolean>(true);

  return (
    <SafeAreaView className='flex-1 justify-center items-center bg-red-100'>
        {
          handle === true
          ?
          <View>
            <Text>Hola Mundo</Text>
            <TouchableOpacity onPress={() => setHandle(false)}>
              <Text>Despedirse</Text>
            </TouchableOpacity>
          </View>
          :
          <View>
            <Text>Adios Mundo</Text>
            <TouchableOpacity onPress={() => setHandle(true)}>
              <Text>Saludar</Text>
            </TouchableOpacity>
          </View>
        }
    </SafeAreaView>
  )
}