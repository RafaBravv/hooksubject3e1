import { View, Text } from 'react-native'
import React from 'react'
import LoginScreen from './screens/loginScreen'
import { SafeAreaView } from 'react-native-safe-area-context'
import "@/global.css"

const index = () => {
  return (
    <SafeAreaView className='flex-1'>
      <LoginScreen/>
    </SafeAreaView>
  )
}

export default index