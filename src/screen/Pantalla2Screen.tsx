import React, { useState } from 'react'
import {  View, Alert,Image,  TouchableOpacity,  ImageBackground} from 'react-native'
import { useNavigation } from '@react-navigation/native'
import { styles } from '../theme/appTheme'
import { TitleComponent } from '../components/TitleComponent'
import { TextComponent } from '../components/TextComponent'
import { InputComponent } from '../components/InputComponent'
import { TextButtonComponent } from '../components/ButtonComponent'


export const Pantalla2Screen = () => {
  const image = {
    uri: 'https://st2.depositphotos.com/40002702/50216/v/450/depositphotos_502165898-stock-illustration-dark-blue-vector-texture-mathematic.jpg'
  }

  const navigation = useNavigation()

  const [num1, setNum1] = useState<string>('')
  const [num2, setNum2] = useState<string>('')
  const [resultado, setResultado] = useState<string>('')

  const calcularDivision = () => {
    const n1 = parseFloat(num1)
    const n2 = parseFloat(num2)

    if (isNaN(n1) || isNaN(n2)) {
      return Alert.alert('Campos vacios', 'Ingrese numeros en los campos vacios')
    }

    const mensajesError: Record<string, string> = {
      indeterminacion: 'Indeterminacion, no existe divicion para cero ',
      divisionPorCero: 'No existe división para cero, ingrese valores validos '
    }

    const esIndeterminacion = n1 === 0 && n2 === 0
    const esDivisionPorCero = n2 === 0

    if (esIndeterminacion || esDivisionPorCero) {
      const mensaje = esIndeterminacion ? mensajesError.indeterminacion : mensajesError.divisionPorCero
      return Alert.alert('Indeterminacion', mensaje)
    }

    const division = n1 / n2
    setResultado(`Resultado de la división: ${division.toFixed(2)}`)
  }

  return (
    <View style={styles.container}>
      <ImageBackground source={image} resizeMode="cover" style={styles.imgFondo} />
      <View  />

      <View style={styles.calculadora}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Image
            source={{ uri: 'https://cdn-icons-png.flaticon.com/512/318/318504.png' }}
            style={styles.BtnRegresar}
          />
        </TouchableOpacity>
      </View>

      <View style={styles.FormContainer}>
        <TitleComponent title="Calculadora" />

        <TextComponent title="Ingrese el primer numero" />
        <InputComponent
          placeholder="ingrese un numero"
          KeyboardType="numeric"
          value={num1}
          onChangeText={setNum1}
        />

        <TextComponent title="Ingrese el segundo numero" />
        <InputComponent
          placeholder="ingrese un numero "
          KeyboardType="numeric"
          value={num2}
          onChangeText={setNum2}
        />
      </View>

      <TouchableOpacity style={styles.btnEstilo} onPress={calcularDivision}>
        <TextButtonComponent title="Calcular división" />
      </TouchableOpacity>

      {resultado.length > 0 && <TextComponent title={resultado} />}
    </View>
  )
}
