// const getPosts = async()=>{
//     const res = await fetch('https://jsonplaceholder.typicode.com/posts');
//     return res.json();

// }

// const getPosts = async()=> {
//     try{
//         const res = await fetch('https://jsonplaceholder.typicode.com/posts');
//         return res.json();
//     }
//     catch(error){
//             throw new Error ('fetch data is failed');
//     }
// }

const getPosts = async()=>{
    const res = await fetch('https://jsonplaceholder.typicode.com/posts');
    

    if(!res.ok){
        throw new Error('Failed to fetch data');
    }
    return res.json();

}

const PostsPage = async() => {

    // const res = await fetch('https://jsonplaceholder.typicode.com/posts');
    // const posts = await res.json();

    const posts = await getPosts()
    
    return (
        <div>
            post length: {posts.length}
        </div>
    );
};

export default PostsPage;