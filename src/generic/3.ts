function merge<T extends object, U extends object>(objA: T, objB: U): T & U {
  return Object.assign({}, objA, objB);
}


const merged = merge({ name: 'Max' }, { age: 18 });
console.log(merged.name);
console.log(merged.age);  

export {};