import MovieScreen from "./Screens/MovieScreen";
export type RootStackParamList = {
    Home: undefined,
    Settings: { itemId: number, otherParams: string}; 
    Movie: { item: number };
};