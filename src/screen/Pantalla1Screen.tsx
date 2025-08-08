import React from 'react'
import { styles } from '../theme/appTheme'
import { StackScreenProps } from '@react-navigation/stack';
import {  Image, TouchableOpacity, View } from 'react-native'
import { TextButtonComponent } from '../components/ButtonComponent';
import { TitleComponent } from '../components/TitleComponent';
import { RootStackParams } from '../navigator/StackNavigator';




type Props = StackScreenProps<RootStackParams, 'Pantalla1'>;


export const Pantalla1Screen = ({ navigation }: Props) => {
    return (
        <View style={styles.container}>
            <View style={styles.titlecontainer}>
                <TitleComponent title='Calculadora '/>
                 <TitleComponent title='ITSQMET '/>
             
            </View>
            <Image
                style={styles.img}
                source={{
                    uri: 'https://wallpapers.com/images/hd/iron-man-black-and-white-kcnxeie36pytk8fd.jpg'
                }}
            />
            <View style={styles.MenubottonContainer}>
                <TouchableOpacity style={styles.btnEstilo} onPress={() => navigation.navigate('Pantalla2')}>
                    <TextButtonComponent title='CLICK AQUI :)'/>
                </TouchableOpacity>
            </View>
        </View>
    )
}
