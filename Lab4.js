function fetchDataWithCallback(url, callback) {
    fetch(url)
        .then(response => {
            if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
            return response.json();
        })
        .then(data => callback(null, data))
        .catch(error => callback(error, null));
}

function getPostsSortedByTitleLength(callback) {
    fetchDataWithCallback('https://jsonplaceholder.typicode.com/posts', (err, posts) => {
        if (err) return console.error(err);
        
        const sortedPosts = posts.sort((a, b) => b.title.length - a.title.length);
        callback(sortedPosts);
    });
}

function getCommentsSortedByName(callback) {
    fetchDataWithCallback('https://jsonplaceholder.typicode.com/comments', (err, comments) => {
        if (err) return console.error(err);
        
        const sortedComments = comments.sort((a, b) => a.name.localeCompare(b.name));
        callback(sortedComments);
    });
}

function getUsersWithFilteredFields() {
    return fetch('https://jsonplaceholder.typicode.com/users')
        .then(response => response.json())
        .then(users => {
            return users.map(user => ({
                id: user.id,
                name: user.name,
                username: user.username,
                email: user.email,
                phone: user.phone
            }));
        });
}

function getUncompletedTodos() {
    return fetch('https://jsonplaceholder.typicode.com/todos')
        .then(response => response.json())
        .then(todos => {
            return todos.filter(todo => !todo.completed);
        });
}

async function getPostsSortedByTitleLengthAsync() {
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/posts');
        const posts = await response.json();
        return posts.sort((a, b) => b.title.length - a.title.length);
    } catch (error) {
        console.error('Ошибка при загрузке posts:', error);
    }
}

async function getCommentsSortedByNameAsync() {
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/comments');
        const comments = await response.json();
        return comments.sort((a, b) => a.name.localeCompare(b.name));
    } catch (error) {
        console.error('Ошибка при загрузке comments:', error);
    }
}

async function getUsersWithFilteredFieldsAsync() {
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users');
        const users = await response.json();
        return users.map(user => ({
            id: user.id,
            name: user.name,
            username: user.username,
            email: user.email,
            phone: user.phone
        }));
    } catch (error) {
        console.error('Ошибка при загрузке users:', error);
    }
}

async function getUncompletedTodosAsync() {
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/todos');
        const todos = await response.json();
        return todos.filter(todo => !todo.completed);
    } catch (error) {
        console.error('Ошибка при загрузке todos:', error);
    }
}

getPostsSortedByTitleLength(posts => console.log('2.a.i Posts (Callbacks):', posts.slice(0, 2)));
getCommentsSortedByName(comments => console.log('2.a.ii Comments (Callbacks):', comments.slice(0, 2)));

getUsersWithFilteredFields().then(users => console.log('2.b.i Users (Promises):', users.slice(0, 2)));
getUncompletedTodos().then(todos => console.log('2.b.ii Todos (Promises):', todos.slice(0, 2)));

(async () => {
    const postsAsync = await getPostsSortedByTitleLengthAsync();
    console.log('2.c.i Posts (Async/Await):', postsAsync.slice(0, 2));
    
    const commentsAsync = await getCommentsSortedByNameAsync();
    console.log('2.c.ii Comments (Async/Await):', commentsAsync.slice(0, 2));

    const usersAsync = await getUsersWithFilteredFieldsAsync();
    console.log('2.c.iii Users (Async/Await):', usersAsync.slice(0, 2));

    const todosAsync = await getUncompletedTodosAsync();
    console.log('2.c.iv Todos (Async/Await):', todosAsync.slice(0, 2));
})();