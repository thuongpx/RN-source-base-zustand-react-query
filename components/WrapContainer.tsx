import React from 'react'
import { StyleSheet } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

const WrapContainer = ({children}: any) => {
  return (
    <SafeAreaView>
      {children}
    </SafeAreaView>
  )
}

export default WrapContainer

const styles = StyleSheet.create({})