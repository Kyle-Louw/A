import { StyleSheet, Text, View, FlatList, ScrollView } from 'react-native';
import { dishes } from '../data/dishes';

export default function MenuScreen() {
  return (
    <ScrollView>
      <View style={styles.container}>
        <Text style={styles.title}>Our Menu</Text>
        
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
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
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
