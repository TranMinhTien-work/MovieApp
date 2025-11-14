import React, {FC} from 'react'
import { Text, View, TouchableWithoutFeedback, Dimensions, Image } from 'react-native'
import Carousel from 'react-native-snap-carousel';
import { useNavigation, NavigationProp } from '@react-navigation/native';
import { RootStackParamList } from '../RootStackParams';
type Props = {
    data: number[];
}

var {width, height} = Dimensions.get('window');

const TrendingMovies:FC<Props> = ({data}) => {
    const navigation = useNavigation<NavigationProp<RootStackParamList>>();
    const handleClick = (item: number) => {
        navigation.navigate('Movie', {item});
    };
    return (
        <View className='mb-8'>
            <Text className='text-white text-xl mx-4 mb-5'> TrendingMovies </Text>
            <Carousel
                data={data}
                renderItem={({item})=> <MovieCard item={item} handleClick={handleClick} />}
                loop={true}
                inactiveSlideOpacity={0.60}
                sliderWidth={width}
                itemWidth={width* 0.8}
                slideStyle={{ display: 'flex', alignItems: 'center' }}
                

            />
        </View>
    );
};

const MovieCard: FC<{ item: number; handleClick: (item: number) => void }> = ({ item, handleClick }) => {
    return (
        <TouchableWithoutFeedback onPress={() => handleClick(item)}>
            <View>
                <Image 
                    source={require('../../assets/images/flow.jpg')}
                    style={{
                        width: width * 0.8,
                        height: height * 0.5,
                        
                    }}
                    className='rounded-3xl'
                />

            </View>

        </TouchableWithoutFeedback>
    );
};

export default TrendingMovies;