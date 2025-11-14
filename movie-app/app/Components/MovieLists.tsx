import React, { FC } from 'react'
import { Text, View, TouchableOpacity,ScrollView, TouchableWithoutFeedback,Image, Dimensions } from 'react-native'
import { styles } from '../theme/index'
import { useNavigation,  NavigationProp } from '@react-navigation/native'
import { RootStackParamList } from '../RootStackParams';
type Props = {
    title: string,
    data: number[],
}
var {width, height} = Dimensions.get('window');
const MovieLists:FC<Props> = ({title, data}) => {
    let movieName = "Hound's hill ";
    const navigation = useNavigation<NavigationProp<RootStackParamList>>();
    return (
        <View className='mb-8 space-y-4'>
            <View className='flex-row justify-between items-center mx-4'>
                <Text className='text-white text-xl'>{title}</Text>
                <TouchableOpacity>
                    <Text style={styles.text} className='text-lg'>See All</Text>
                </TouchableOpacity>
            </View>
            {/* movie row */}
            <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={{ paddingHorizontal: 15 }}
            >
                {
                    data.map((item, index) => {
                        return (
                            <TouchableWithoutFeedback
                            
                                key={index}
                                onPress={()=> navigation.navigate('Movie', { item })}
                            >
                                <View className='space-y-1 mr-4'>
                                    <Image
                                        source={require("../../assets/images/hound's hill.jpg")}
                                        className='rounded-3xl'
                                        style={{
                                            width: width * 0.33,
                                            height: height * 0.22,
                                        }}
                                    />

                                    
                                    <Text className='text-neutral-300 ml-1'>
                                        {
                                            movieName.length>14? movieName.slice(0,14) + '...': movieName
                                        }
                                    </Text>
                                </View>
                                
                            </TouchableWithoutFeedback>
                        )
                    })
                    
                }

            </ScrollView>
        </View>
    )
}

export default MovieLists;