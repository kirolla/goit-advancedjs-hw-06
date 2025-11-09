type User = {
 name: string;
 surname: string;
 email: string;
 password: string;
}
function createOrUpdateUser(initialValues: Partial<User>) {
 console.log("Updated user with:", initialValues);
}

createOrUpdateUser({ email: 'user@mail.com', password: 'password123' });
createOrUpdateUser({ name: 'John', email: 'john@mail.com' });
createOrUpdateUser({ surname: 'Doe' });
createOrUpdateUser({}); 

export {};