import axios from 'axios';

const apiURL = 'https://jsonplaceholder.typicode.com/posts';

//1.get all posts
export async function getPosts() {
    const { data } = await axios.get(apiURL);
    return data;
}

(async () => {
    console.log(await getPosts());
})