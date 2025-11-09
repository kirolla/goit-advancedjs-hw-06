interface KeyValuePair<K, V> {
 key: K;
 value: V;
}

const pair1: KeyValuePair<string, number> = { key: 'age', value: 25 };
const pair2: KeyValuePair<number, boolean> = { key: 1, value: true };
const pair3: KeyValuePair<string, string[]> = { key: 'name', value: ['ts', 'generics'] };

console.log(pair1, pair2, pair3);

export {};