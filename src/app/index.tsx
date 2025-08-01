import { Text, TextInput } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { Button } from '../components/button'
import { useState } from 'react'
import useUser from '../store/userStore';
import { router } from 'expo-router';

export default function Index() {
  const [userData, setUserData] = useState<{ name: string, pass: string }>();
  const { setUserData: setUserDataStore } = useUser();

  const handleSubmit = () => {
    setUserDataStore(userData?.name ?? '', userData?.pass ?? '')
    router.push('/home')
  }

  return (
    <SafeAreaView className="flex-1 w-full items-center justify-center bg-gray-100 p-4">
      <Text className="text-center font-bold text-4xl">React Native</Text>
      <TextInput
        className='bg-gray-200 border w-full p-2 rounded-md my-2'
        placeholder='Digite seu nome'
        onChangeText={(e) => setUserData(prev => ({ ...prev, name: e, pass: prev?.pass ?? '' }))}
        value={userData?.name ?? ''}
        keyboardType="default"
      />
      <TextInput
        className='bg-gray-200 border w-full p-2 rounded-md my-2'
        placeholder='Digite sua senha'
        secureTextEntry
        onChangeText={(e) => setUserData(prev => ({ ...prev, pass: e, name: prev?.name ?? '' }))}
        value={userData?.pass ?? ''}
        keyboardType="default"
      />
      <Button title='Enviar' className='bg-blue-500 w-full p-2 rounded-md' textClassName='text-xl text-center text-white' onPress={handleSubmit} />
      <Button title='Navegar Lista' className='bg-blue-500 w-full p-2 rounded-md' textClassName='text-xl text-center text-white' onPress={() => router.push('/list')} />
    </SafeAreaView>
  )
}
