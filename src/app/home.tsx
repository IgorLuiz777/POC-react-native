import { ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import useUser from "../store/userStore";
import { useEffect, useState } from "react";
import axios from 'axios'

export default function Home() {
  const { userData } = useUser();
  const [post, setPosts] = useState<{ id: number, userId: number, title: string, body: string }[]>();

  const fetchPosts = () => {
    axios.get<{ id: number, userId: number, title: string, body: string }[]>('https://jsonplaceholder.typicode.com/posts')
      .then((result) => {
        setPosts(result.data)
      })
  };

  useEffect(() => {
    fetchPosts()
  }, []);

  return (
    <SafeAreaView className="flex-1 items-center">
      <ScrollView>
        <Text className="font-bold text-3xl text-center">HOME</Text>
        <Text className="font-bold text-xl text-center">{userData.name}</Text>

        {post?.map((post) => (
          <View className="m-4 shadow-lg shadow-black/80 border border-gray-400 rounded-md bg-white p-2" key={post.id}>
            <Text className="font-bold text-xl">{post.title}</Text>
            <Text className="text-lg">{post.body}</Text>
            <Text className="px-2 py-1 text-sm self-end bg-blue-400 rounded-full border">{post.id}</Text>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  )

}
