import React from 'react';
import {StatusBar} from 'expo-status-bar';
import {Alert,Button,Image,ScrollView,SectionList,Text,TextInput,TouchableOpacity,View,} from 'react-native';
import {FontAwesome6} from '@expo/vector-icons';
import {Picker} from '@react-native-picker/picker';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {datasource, getCardUrl} from './Data';
import {homeStyles, formStyles} from './Styles';

const Home = ({navigation}) => {
    const renderItem = ({item, index, section}) => {
        return (
            <TouchableOpacity
                style={[homeStyles.itemContainer, {backgroundColor: section.bgcolor}]}
                onPress={() =>
                    navigation.navigate('Edit', {
                        index: index,
                        type: section.title,
                        name: item.name,
                        card: item.card,
                    })
                }>
                <Text style={homeStyles.pokemonName}>{item.name}</Text>
                <Image source={{uri: getCardUrl(item.card)}} style={homeStyles.cardImage}/>
            </TouchableOpacity>
        );
    };

    return (
        <View style={homeStyles.container}>
            <StatusBar/>
            <View style={homeStyles.buttonWrapper}>
                <Button title="ADD POKEMON" onPress={() => navigation.navigate('Add')}/>
            </View>

            <SectionList
                sections={datasource}
                keyExtractor={(item, index) => `${item.name}-${index}`}
                renderItem={renderItem}
                contentContainerStyle={homeStyles.listContent}
                renderSectionHeader={({section: {title, bgcolor, iconName, iconColor}}) => (
                    <View style={[homeStyles.headerContainer, {backgroundColor: bgcolor}]}>
                        <FontAwesome6
                            name={iconName}
                            size={18}
                            color={iconColor}
                            style={homeStyles.headerIcon}
                        />
                        <Text style={[homeStyles.headerText, {color: iconColor}]}>{title}</Text>
                    </View>
                )}
            />
        </View>
    );
};




const Add = ({navigation}) => {
    const [name, setName] = React.useState('');
    const [card, setCard] = React.useState('');
    const [type, setType] = React.useState('Electric');

    const handleSubmit = () => {
        if (name.trim() === '' || card.trim() === '') {
            Alert.alert('Missing details', 'Please enter a name and a card number.');
            return;
        }
        const section = datasource.find((s) => s.title === type);
        section.data.push({name: name.trim(), card: card.trim()});
        navigation.navigate('Home');
    };

    return (
        <ScrollView style={formStyles.container} contentContainerStyle={formStyles.content}>
            <Text style={formStyles.title}>Add Pokemon</Text>

            <Text style={formStyles.label}>Name</Text>
            <TextInput
                style={formStyles.input}
                value={name}
                placeholder="e.g. Bulbasaur"
                onChangeText={(text) => setName(text)}
            />

            <Text style={formStyles.label}>Card number</Text>
            <TextInput
                style={formStyles.input}
                value={card}
                placeholder="e.g. 1"
                keyboardType="numeric"
                onChangeText={(text) => setCard(text)}
            />

            <Text style={formStyles.label}>Type</Text>
            <View style={formStyles.pickerBox}>
                <Picker selectedValue={type} onValueChange={(value) => setType(value)}>
                    {datasource.map((s) => (
                        <Picker.Item key={s.title} label={s.title} value={s.title}/>
                    ))}
                </Picker>
            </View>

            {card.trim() !== '' && (
                <View style={formStyles.preview}>
                    <Image source={{uri: getCardUrl(card.trim())}} style={formStyles.cardImage}/>
                </View>
            )}

            <View style={formStyles.buttonRow}>
                <TouchableOpacity
                    style={[formStyles.button, formStyles.cancelButton]}
                    onPress={() => navigation.navigate('Home')}>
                    <Text style={formStyles.buttonText}>Cancel</Text>
                </TouchableOpacity>
                <TouchableOpacity
                    style={[formStyles.button, formStyles.addButton]}
                    onPress={handleSubmit}>
                    <Text style={formStyles.buttonText}>Add</Text>
                </TouchableOpacity>
            </View>
        </ScrollView>
    );
};


const Edit = ({navigation, route}) => {
    const [name, setName] = React.useState(route.params.name);
    const [card, setCard] = React.useState(route.params.card);
    const [type, setType] = React.useState(route.params.type);

    const handleSave = () => {
        if (name.trim() === '' || card.trim() === '') {
            Alert.alert('Missing details', 'Please enter a name and a card number.');
            return;
        }
        const updated = {name: name.trim(), card: card.trim()};
        const oldSection = datasource.find((s) => s.title === route.params.type);

        if (type === route.params.type) {
            oldSection.data[route.params.index] = updated;
        } else {
            oldSection.data.splice(route.params.index, 1);
            datasource.find((s) => s.title === type).data.push(updated);
        }
        navigation.navigate('Home');
    };

    const handleDelete = () => {
        Alert.alert('Confirm Delete', `Are you sure you want to delete ${route.params.name}?`, [
            {
                text: 'Yes',
                onPress: () => {
                    const section = datasource.find((s) => s.title === route.params.type);
                    section.data.splice(route.params.index, 1);
                    navigation.navigate('Home');
                },
            },
            {text: 'No'},
        ]);
    };

    return (
        <ScrollView style={formStyles.container} contentContainerStyle={formStyles.content}>
            <Text style={formStyles.title}>Edit Pokemon</Text>

            <Text style={formStyles.label}>Name</Text>
            <TextInput
                style={formStyles.input}
                value={name}
                onChangeText={(text) => setName(text)}
            />

            <Text style={formStyles.label}>Card number</Text>
            <TextInput
                style={formStyles.input}
                value={card}
                keyboardType="numeric"
                onChangeText={(text) => setCard(text)}
            />

            <Text style={formStyles.label}>Type</Text>
            <View style={formStyles.pickerBox}>
                <Picker selectedValue={type} onValueChange={(value) => setType(value)}>
                    {datasource.map((s) => (
                        <Picker.Item key={s.title} label={s.title} value={s.title}/>
                    ))}
                </Picker>
            </View>

            {card.trim() !== '' && (
                <View style={formStyles.preview}>
                    <Image source={{uri: getCardUrl(card.trim())}} style={formStyles.cardImage}/>
                </View>
            )}

            <View style={formStyles.buttonRow}>
                <TouchableOpacity
                    style={[formStyles.button, formStyles.cancelButton]}
                    onPress={() => navigation.navigate('Home')}>
                    <Text style={formStyles.buttonText}>Cancel</Text>
                </TouchableOpacity>
                <TouchableOpacity
                    style={[formStyles.button, formStyles.saveButton]}
                    onPress={handleSave}>
                    <Text style={formStyles.buttonText}>Save</Text>
                </TouchableOpacity>
                <TouchableOpacity
                    style={[formStyles.button, formStyles.deleteButton]}
                    onPress={handleDelete}>
                    <Text style={formStyles.buttonText}>Delete</Text>
                </TouchableOpacity>
            </View>
        </ScrollView>
    );
};



const Stack = createNativeStackNavigator();

const App = () => {
    return (
        <NavigationContainer>
            <Stack.Navigator screenOptions={{headerShown: false}}>
                <Stack.Screen name="Home" component={Home}/>
                <Stack.Screen name="Add" component={Add}/>
                <Stack.Screen name="Edit" component={Edit}/>
            </Stack.Navigator>
        </NavigationContainer>
    );
};

export default App;