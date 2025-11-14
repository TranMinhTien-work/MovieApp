import { Text, View, Platform, TouchableOpacity, ScrollView } from 'react-native';
import React, {useState, useEffect} from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { Bars3CenterLeftIcon, MagnifyingGlassIcon } from 'react-native-heroicons/outline'
import {Stack, useNavigation} from 'expo-router';
import TrendingMovies from '../Components/TrendingMovies';
import MovieList from '../Components/MovieLists'
import { styles } from '../theme/index'


const android = Platform.OS === 'android';

const HomeScreen = () => {
    // data
    const [trending, setTrending] = useState([1,2,3]);
    const [upcoming, setUpcoming] = useState([1,2,3]);
    const [topRated, setTopRated] = useState([1,2,3]);

    // navigation options
    const navigation = useNavigation();
    useEffect(() => {
        navigation.setOptions({ headerShown: false });
    }, [navigation]);


    return (
        <View className="flex-1 bg-neutral-800">
            {/* search bar and logo*/}
            <SafeAreaView className={android ? "mb-3" : '-mb-2'}>
                <StatusBar style="light" />

                <View className="flex-row justify-between items-center mx-4">
                    <Bars3CenterLeftIcon size="30" strokeWidth={2} color="white" />
                    <Text className="text-white font-bold text-3xl">
                        <Text style={styles.text}>M</Text>ovies
                    </Text>
                    <TouchableOpacity>
                        <MagnifyingGlassIcon size="30" strokeWidth={2} color="white" />
                    </TouchableOpacity>
                </View>
            </SafeAreaView>

            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={{ paddingBottom: 10 }}
            >
                {/* Trending movies carousel*/}
                <TrendingMovies data={trending} />

                {/* upcoming Movies row */}
                <MovieList title="Upcoming" data={upcoming}/>

                {/* Top rated Movies row */}
                <MovieList title="Top Rated" data={topRated}/>
            </ScrollView>
        </View>
    );
};


export default HomeScreen;