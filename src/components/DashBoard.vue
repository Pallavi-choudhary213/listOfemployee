<template src="./template/Dashboard.html"></template>
<script>
import axios from 'axios';
export default {
    data() {
        return {
              bookCreat: {
                    title: '',
                    author: '',
                    page: '',
                    language: '',
                    price: '',
                },
          
        }
    },
    methods:{
        register(){
            axios.post('http://localhost:9596/save', this.bookCreat)        //save book
        .then(response => {
         // this.books = response.data;
         console.error('create book books:',response);
        })
        .catch(error => {
          console.error('Error fetching books:', error);
        });
        }
    }
}
</script>