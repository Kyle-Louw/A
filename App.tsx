import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Image, ScrollView, TextInput, FlatList } from 'react-native';
import React from 'react';
import DropDownPicker from 'react-native-dropdown-picker';
import { dishes } from './data/dishes';

export default function App() {
  // State for the text input
  const [ dishName, setDishName ] = React.useState('');
  const [ description, setDescription ] = React.useState('');
  const [ price, setPrice ] = React.useState('');


  // State for the dropdown picker
  const [open, setOpen] = React.useState(false);
  const [value, setValue] = React.useState(null);
  const [items, setItems] = React.useState([
    {label: 'Starters', value: 'starters'},
    {label: 'Main Course', value: 'main_course'},
    {label: 'Desserts', value: 'desserts'},
  ]);
  return (
    // ScrollView allows the content to be scrollable,
    <ScrollView>
    <View style={styles.container}>
      <Text>Chef Cristofels menu</Text>

      <Image source={require('./assets/food.jpg')}
       style={{ width: 200, height: 200 }} />
      <StatusBar style="auto" />

      <TextInput
        style={{ height: 40, borderColor: 'gray', borderWidth: 1, width: 200, marginTop: 20 }}
        onChangeText={text => setDishName(text)}
        value={dishName}
        placeholder="Dish name"
      />

      <DropDownPicker style={styles.dropdownContainer}
        open={open}
        value={value}
        items={items}
        setOpen={setOpen}
        setValue={setValue}
        setItems={setItems}
        listMode='SCROLLVIEW'
      />

       <TextInput
        style={{ height: 40, borderColor: 'gray', borderWidth: 1, width: 200, marginTop: 20 }}
        onChangeText={text => setDescription(text)}
        value={description}
        placeholder="Description of the dish"
      />

       <TextInput
        style={{ height: 40, borderColor: 'gray', borderWidth: 1, width: 200, marginTop: 20 }}
        onChangeText={text => setPrice(text)}
        value={price}
        placeholder="Price of the dish"
      />

      <Text style={styles.dishTitle}>Menu Items</Text>
      <FlatList
        data={dishes}
        keyExtractor={(item) => item.id}
        scrollEnabled={false}
        renderItem={({ item }) => (
          <View style={styles.dishCard}>
            <Text style={styles.dishName}>{item.name}</Text>
            <Text style={styles.dishDescription}>{item.description}</Text>
            <View style={styles.dishFooter}>
              <Text style={styles.dishPrice}>{item.price}</Text>
              <Text style={styles.dishCategory}>{item.category}</Text>
            </View>
          </View>
        )}
      />

    </View>

    </ScrollView>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  dropdownContainer: {
    width: 200,
    marginTop: 20,
    borderWidth: 1,
    borderColor: 'gray',
    alignItems: 'center',
    
  },
  dishTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 30,
    marginBottom: 15,
  },
  dishCard: {
    backgroundColor: '#f5f5f5',
    borderRadius: 8,
    padding: 12,
    marginBottom: 10,
    width: 280,
    borderLeftWidth: 4,
    borderLeftColor: '#FF6B6B',
  },
  dishName: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 5,
  },
  dishDescription: {
    fontSize: 13,
    color: '#666',
    marginBottom: 10,
  },
  dishFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  dishPrice: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#FF6B6B',
  },
  dishCategory: {
    fontSize: 12,
    color: '#999',
    textTransform: 'uppercase',
  },
});

// What i used so far to help me code my app
//https://hossein-zare.github.io/react-native-dropdown-picker-website/docs
//https://reactnative.dev/docs
