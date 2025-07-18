<template>
  <v-sheet class="mx-auto" width="800">
    <v-btn class="mt-2" @click="getBookList" block>Book List...</v-btn>
    <v-data-table
      :headers="headers"
      :items="books"
      class="border rounded pa-4"
    />
  </v-sheet>
</template>

<script>
import axios from 'axios';

export default {
  data() {
    return {
      books: [],
      headers: [
        { title: 'Id', key: 'id' },
        { title: 'Author', key: 'author' },
        { title: 'Language', key: 'language' },
        { title: 'Price', key: 'price' },
        { title: 'Page', key: 'page' },
        { title: 'Title', key: 'title' }
      ]
    }
  },
  methods: {
    getBookList() {
      axios.get('http://localhost:9596/getAllBook')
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
