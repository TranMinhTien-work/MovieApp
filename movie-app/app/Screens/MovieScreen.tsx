import React, {useEffect } from 'react'
import { useNavigation } from 'expo-router'
import { Text, View } from 'react-native'

const MovieScreen = () => {
    // navigation options
        const navigation = useNavigation();
        useEffect(() => {
            navigation.setOptions({ headerShown: false });
        }, [navigation]);
    return (
        <View>
            <Text> textInComponent </Text>
        </View>
    )

}

export default MovieScreen
