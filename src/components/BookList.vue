<template src="./template/BookList.html"></template>
<script>
import axios from 'axios';
export default {
    data() {
        return {
            books:[],
            headers: [
                { key: 'author', title: 'Author' },
                { key: 'language', title: 'Language' },
                { key: 'price', title: 'Price' },
                { key: 'page', title: 'Page' },
                { key: 'title', title: 'Title' }
            ]
        }
    },
    methods:{
        getBookList(){
            axios.get('http://localhost:9596/getAllBook')             //Fetch all books
        .then(response => {
          this.books = response.data;
        })
        .catch(error => {
          console.error('Error fetching books:', error);
        });
        }
    }
}
</script>