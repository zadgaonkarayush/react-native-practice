import useDebounce from '@/utils/useDebounce';
import { useMemo, useRef, useState } from 'react';
import { FlatList, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
const DATA = [
  { id: 1, name: 'Ayush Zadgaonkar', email: 'ayush@example.com' },
  { id: 2, name: 'Rahul Sharma', email: 'rahul.sharma@example.com' },
  { id: 3, name: 'Neha Patil', email: 'neha.patil@example.com' },
  { id: 4, name: 'Amit Verma', email: 'amit.verma@example.com' },
];
const Search = () => {
  const [query, setQuery] = useState('');
  const cacheRef = useRef(new Map());
  const debouncedQuery = useDebounce(query);
  const key = debouncedQuery.toLowerCase();

  const results = useMemo(() => {
    if (!key) return [];

    if (cacheRef.current.has(key)) {
      return cacheRef.current.get(key);
    }
    const filtered = DATA.filter(
      (item) =>
        item.name.toLowerCase().includes(key) ||
        item.email.toLowerCase().includes(key),
    );

    cacheRef.current.set(key, filtered);
    return filtered;
  }, [key]);

  return (
    <SafeAreaView style={styles.container}>
      <Text style={{ fontSize: 18, fontWeight: 'bold', color: 'white' }}>
        Search Component
      </Text>
      <TextInput
        placeholder='Search...'
        style={{ fontSize: 18, fontWeight: 'bold', backgroundColor: 'white' }}
        value={query}
        onChangeText={setQuery}
      />
      <FlatList
        data={results}
        keyExtractor={(item) => item.id.toString()}
        ListEmptyComponent={
          debouncedQuery ? <Text>No results found</Text> : null
        }
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Text style={styles.name}>
              {item.name} - <Text style={styles.mail}>{item.email}</Text>
            </Text>
          </View>
        )}
      />
    </SafeAreaView>
  );
};

export default Search;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  item: {
    padding: 16,
  },
  name: {
    color: 'white',
  },
  mail: {
    color: 'white',
  },
});
