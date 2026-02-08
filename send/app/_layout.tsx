import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    
    <Stack>
      <Stack.Screen name="index" options={{ headerTitle: 'Posts'  }} />
      <Stack.Screen name = "alert"/>
    </Stack>
    
  );


  {/*<View style={styles.Header}>
          <Image source={require('/Users/origamix/Practical/assets/images/backarrow.png')} style ={{ width: 20, height: 20, borderRadius: 10, }}/>
          <Text style={{ fontWeight: 'bold', alignItems: 'center' }} >Posts </Text>
          <Text >fchwpo</Text>
          
        </View> */}
}
