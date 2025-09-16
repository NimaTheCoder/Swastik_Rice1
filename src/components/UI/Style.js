import Color from '../Color'
import { StyleSheet } from 'react-native'
import { widthPercentageToDP as w, heightPercentageToDP as h } from 'react-native-responsive-screen';



export const bottomNavigationStyle = StyleSheet.create({
    container: {
        width: w('100%'),
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'space-around',
        borderTopColor: '#ddd',
        borderTopWidth: 1,
        paddingTop: 10,
        paddingBottom: 10,
        marginLeft: 'auto',
        marginRight: 'auto'
    },
    menuItem: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
    },
    menuText: {
        color: '#555',
        fontSize: 12,
        fontWeight: '500',
        marginTop: 2,
    },
    icon: {
        color: Color.blueDark,
    }
})
