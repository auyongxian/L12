import {StyleSheet} from 'react-native';

const homeStyles = StyleSheet.create({
    container: {
        flex: 1,
        paddingTop: 40,
    },
    buttonWrapper: {
        padding: 20,
        borderWidth: 1,
    },
    listContent: {
        padding: 20,
    },
    headerContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 6,
        borderWidth: 1,
        borderColor: '#555555',
    },
    headerIcon: {
        marginRight: 6,
    },
    headerText: {
        fontSize: 18,
        fontWeight: 'bold',
        letterSpacing: 0.5,
        textTransform: 'uppercase',
    },
    itemContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        borderWidth: 1,
        padding: 30,
    },
    pokemonName: {
        fontSize: 18,
        fontWeight: 'bold',
        flex: 1,
        textAlign: 'left',
    },
    cardImage: {
        width: 170,
        height: 235,
    },
});

// shared by the Add and Edit screens
const formStyles = StyleSheet.create({
    container: {
        flex: 1,
    },
    content: {
        padding: 20,
        paddingTop: 50,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 20,
    },
    label: {
        fontSize: 16,
        fontWeight: 'bold',
        marginBottom: 6,
    },
    input: {
        borderWidth: 1,
        borderRadius: 6,
        padding: 10,
        fontSize: 16,
        marginBottom: 16,
    },
    pickerBox: {
        borderWidth: 1,
        borderRadius: 6,
        marginBottom: 16,
    },
    preview: {
        alignItems: 'center',
        marginBottom: 16,
    },
    cardImage: {
        width: 170,
        height: 235,
    },
    buttonRow: {
        flexDirection: 'row',
    },
    button: {
        flex: 1,
        padding: 14,
        borderRadius: 6,
        alignItems: 'center',
        marginHorizontal: 6,
    },
    cancelButton: {
        backgroundColor: '#718096',
    },
    addButton: {
        backgroundColor: '#2196F3',
    },
    saveButton: {
        backgroundColor: '#38A169',
    },
    deleteButton: {
        backgroundColor: '#E53E3E',
    },
    buttonText: {
        color: 'white',
        fontSize: 16,
        fontWeight: 'bold',
    },
});

export {homeStyles, formStyles};