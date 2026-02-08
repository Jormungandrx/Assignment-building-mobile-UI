import { Button } from '@react-navigation/elements';
import { Image, StyleSheet, Text, View } from 'react-native';



//button?????

export default function Index() {
 
  return (
    <><View>


      <View style={styles.IgHeader}>
        <Image source={require('/Users/origamix/send/assets/images/brown.png')} style = {{width:30, height: 30, borderRadius: 15}} />
        <Text style={{ fontWeight: 'bold', paddingLeft: 5, height: 20 }}>fchwpo</Text>
        <Image source={require('/Users/origamix/send/assets/images/verified.png')} style = {{width:20, height: 20, borderRadius: 5, paddingLeft: 5}}/>
        <Text style = {{paddingLeft: 275, paddingBottom: 15}}>...</Text>
      </View>

      <View style={styles.ImageHold}>
        <Image source={require('/Users/origamix/send/assets/images/cover.png')} style = {{width: 420, height: 500 }}/>
        
      </View>
      <View style={styles.Dots}>
        <Image source={require('/Users/origamix/send/assets/images/menu.png')} style = {{width: 40, height: 10 }}/>
      </View>
      <View style={styles.bar}>
       <Image source={require('/Users/origamix/send/assets/images/heart.png')} style = {styles.baricons}/>
        <Image source={require('/Users/origamix/send/assets/images/chat.png')} style = {styles.baricons }/>
        <Image source={require('/Users/origamix/send/assets/images/refreshing.png')}style = {styles.baricons } />
        <Image source={require('/Users/origamix/send/assets/images/send.png')} style = {styles.baricons }/>
        <Text>                                                           </Text>
        <Image source = {require('/Users/origamix/send/assets/images/bookmark.png')} style = {{flexDirection: 'row',  width: 25, height: 22}}/>
      </View>
      </View>
       

      <View style = {styles.likes}>
        <Text>Liked by 
          <Text style={{ fontWeight: 'bold' }}> masterganzy</Text> and 
          <Text style={{ fontWeight: 'bold' }}> others </Text>
        </Text>
      </View>
      <View style = {styles.caption}>
        
        <Text style={{ fontWeight: 'bold' }}>fchwpo </Text><Text>Time is Money check out this years latest issue <Image source={require('/Users/origamix/send/assets/images/basketball.png')} style = {{width: 20, height: 20 }}/></Text>
      </View>

      <View style = {styles.date}>
        <Text style={{ color: '#999' }}>October 2, 2024</Text>
      </View>

      <View>
        <Button onPress = {() => "Alert Button Pressed"}>About</Button>
      </View>

  </>
)
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0c0d0d',
    alignItems: 'center',
    justifyContent: 'center',
  },
  Header: {
    flexDirection: 'row',
    paddingTop: 10,
    backgroundColor: 'white',
  
  },
  IgHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 0,
    height: 45,
    

   
    
  },
  ImageHold: {
    alignItems: 'center',
  },
  Dots: {
    alignItems: 'center',
    paddingBottom: 0,
    paddingTop: 10,
  },
  bar: {
  flexDirection: 'row',
  alignItems: 'flex-start',
  justifyContent: 'flex-start',
  marginVertical: 5,
  paddingTop: 0,

  },
  baricons: {
    width: 20, 
    height: 20,
    marginRight: 15,
  },
  caption: {
    alignItems: 'baseline',
    flexDirection: 'row',
    width: 300,

  },
  likes:
  {
    marginBottom: 0,
    marginTop: 5,
  },

  text: {
    fontFamily: 'ProximaNova',
    color: 'black',
    fontSize: 16,
  },

  date: {
    marginTop: 5
  }

});
