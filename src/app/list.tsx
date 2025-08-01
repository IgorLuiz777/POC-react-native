import { useState } from "react";
import { FlatList, TextInput, TouchableHighlight, View, Text, Alert } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type ItemProps = {
  title: string;
  onPress: () => void;
};

function Item({ title, onPress }: ItemProps) {
  return (
    <View className="flex-row items-center bg-gray-800 rounded-lg mb-3 px-3 py-2 shadow-md">
      <Text className="flex-1 text-white text-base font-medium">{title}</Text>
      <TouchableHighlight
        className="bg-red-500 rounded-md ml-3 px-2"
        underlayColor="#b91c1c"
        onPress={onPress}
      >
        <Text className="text-white font-semibold text-base">X</Text>
      </TouchableHighlight>
    </View>
  );
}

export default function ParticipantsList() {
  const [participants, setParticipants] = useState<{ id: number, name: string }[]>([{ id: 1, name: 'CR7' }]);
  const [participantInput, setParticipantInput] = useState('');

  const handleAddParticipant = () => {
    if (participantInput.trim()) {
      const participantAlreadyExists = participants.some(x => x.name === participantInput);
      if (participantAlreadyExists) {
        return Alert.alert('Participante existente', 'Já existe um participante com esse nome!');
      }
      Alert.alert(
        'Confirmação',
        `Adicionar participante "${participantInput}"?`,
        [
          { text: 'Cancelar', style: 'cancel' },
          {
            text: 'Adicionar',
            onPress: () => {
              setParticipants(prev => [
                ...prev,
                { id: Date.now(), name: participantInput }
              ]);
              setParticipantInput('');
            }
          }
        ]
      );
      return;
    }
  }

  const handleDeleteParticipant = (participantId: number) => {
    Alert.alert(
      'Remover participante',
      'Tem certeza que deseja remover este participante?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Remover',
          style: 'destructive',
          onPress: () => {
            setParticipants(prev => prev.filter(x => x.id !== participantId));
          }
        }
      ]
    );
  }

  return (
    <View className="bg-gray-700 flex-1">
      <SafeAreaView className="flex-1">
        <View className="flex-row items-center mt-6 mb-6 px-4">
          <TextInput
            className="flex-1 font-bold rounded-md text-md border border-gray-500 text-white bg-gray-900 px-4 py-2 mr-3"
            keyboardType="default"
            placeholder="Digite o nome do participante..."
            placeholderTextColor="#a3a3a3"
            value={participantInput}
            onChangeText={(e) => setParticipantInput(e)}
          />
          <TouchableHighlight
            className="bg-green-600 rounded-md py-1 px-3"
            underlayColor="#15803d"
            onPress={handleAddParticipant}>
            <Text className="text-white font-bold text-lg">+</Text>
          </TouchableHighlight>
        </View>

        <FlatList
          contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 24 }}
          data={participants}
          renderItem={(item) => <Item title={item.item.name} onPress={() => handleDeleteParticipant(item.item.id)} />}
          keyExtractor={(item) => item.id.toString()}
        />
      </SafeAreaView>
    </View>
  )
}
