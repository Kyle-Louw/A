import { StyleSheet, Text, View, ScrollView, TextInput, TouchableOpacity, FlatList } from 'react-native';
import React from 'react';
import DropDownPicker from 'react-native-dropdown-picker';
import { dishes } from '../data/dishes';

export default function AdminScreen() {
  const [dishName, setDishName] = React.useState('');
  const [description, setDescription] = React.useState('');
  const [price, setPrice] = React.useState('');
  const [open, setOpen] = React.useState(false);
  const [value, setValue] = React.useState(null);
  const [items, setItems] = React.useState([
    { label: 'Starters', value: 'starters' },
    { label: 'Main Course', value: 'main_course' },
    { label: 'Desserts', value: 'desserts' },
  ]);
  const [addedDishes, setAddedDishes] = React.useState([]);

  const handleAddDish = () => {
    if (!dishName || !description || !price || !value) return;

    const newDish = {
      id: `temp_${Date.now()}`,
      name: dishName,
      description: description,
      price: price,
      category: value,
    };

    setAddedDishes([...addedDishes, newDish]);
    
    // Clear fields after adding
    setDishName('');
    setDescription('');
    setPrice('');
    setValue(null);
  };

  return (
    <ScrollView>
      <View style={styles.container}>
        <Text style={styles.title}>Admin Panel - Manage Dishes</Text>

        <TextInput
          style={styles.input}
          onChangeText={setDishName}
          value={dishName}
          placeholder="Dish name"
        />

        <DropDownPicker
          style={styles.dropdown}
          open={open}
          value={value}
          items={items}
          setOpen={setOpen}
          setValue={setValue}
          setItems={setItems}
          placeholder="Select category"
          listMode="SCROLLVIEW"
        />

        <TextInput
          style={styles.input}
          onChangeText={setDescription}
          value={description}
          placeholder="Description of the dish"
        />

        <TextInput
          style={styles.input}
          onChangeText={setPrice}
          value={price}
          placeholder="Price of the dish"
        />

        <TouchableOpacity style={styles.button} onPress={handleAddDish}>
          <Text style={styles.buttonText}>Add Dish</Text>
        </TouchableOpacity>

        <Text style={styles.subtitle}>Current Dishes</Text>
        <FlatList
          data={[...dishes, ...addedDishes]}
          keyExtractor={(item) => item.id}
          scrollEnabled={false}
          renderItem={({ item }) => (
            <View style={styles.dishCard}>
              <Text style={styles.dishName}>{item.name}</Text>
              <Text style={styles.dishDescription}>{item.description}</Text>
              <Text style={styles.dishPrice}>{item.price}</Text>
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
    padding: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  subtitle: {
    fontSize: 18,
    fontWeight: '600',
    marginTop: 30,
    marginBottom: 15,
  },
  input: {
    height: 40,
    borderColor: 'gray',
    borderWidth: 1,
    width: 280,
    marginTop: 15,
    paddingHorizontal: 10,
    borderRadius: 5,
  },
  dropdown: {
    width: 280,
    marginTop: 15,
    borderWidth: 1,
    borderColor: 'gray',
  },
  button: {
    backgroundColor: '#FF6B6B',
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 5,
    marginTop: 20,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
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
    marginBottom: 5,
  },
  dishPrice: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#FF6B6B',
  },
});
