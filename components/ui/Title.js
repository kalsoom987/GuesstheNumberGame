import {Text,StyleSheet} from 'react-native';
function Tilte({childern}){
    return 
<Text style={styles.title}>{childern}</Text>
}
export default Tilte;
const styles = StyleSheet.create({
 title:{
fontSize:33,
fontWeight:"bold",
color:'#ddb52f',
textAlign:'center',
borderWidth:4,
borderColor:"#922c07ff",


}
});