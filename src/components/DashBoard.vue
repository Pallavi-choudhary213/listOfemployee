<template>
  <v-container>
    <v-btn @click="toggleForm" color="primary">
      CREATE NEW BOOK DATA
    </v-btn>

    <v-btn @click="showBookList" color="secondary" class="mt-2">
      SHOW BOOK LIST
    </v-btn>

    <!-- Form Card -->
    <v-card v-if="showForm" class="mx-auto mt-6" max-width="500">
      <v-sheet class="mx-auto" width="500">
        <v-form class="border rounded pa-4" @submit.prevent="register">
          <v-text-field label="Author" v-model="bookCreat.author"></v-text-field>
          <v-text-field label="Language" v-model="bookCreat.language"></v-text-field>
          <v-text-field label="Page" v-model="bookCreat.page"></v-text-field>
          <v-text-field label="Price" v-model="bookCreat.price"></v-text-field>
          <v-text-field label="Title" v-model="bookCreat.title"></v-text-field>
          <v-btn class="mt-2" type="submit" block>Submit</v-btn>
        </v-form>
      </v-sheet>
    </v-card>

    <!-- Book List Table -->
    <v-card v-if="showTable" class="mx-auto mt-6" max-width="800">
      <v-sheet class="mx-auto" width="800">
        <v-data-table :headers="headers" :items="books" class="border rounded pa-4" />
      </v-sheet>
    </v-card>
  </v-container>
</template>

<script>
import axios from 'axios';

export default {
  data() {
    return {
      showForm: false,
      showTable: false,
      bookCreat: {
        title: '',
        author: '',
        page: '',
        language: '',
        price: '',
      },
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
    toggleForm() {
      this.showForm = true;
      this.showTable = false;
    },
    showBookList() {
      this.getBookList();
      this.showForm = false;
      this.showTable = true;
    },
    register() {
      axios.post('http://localhost:9596/save', this.bookCreat)
        .then(response => {
          console.log('Book created:', response.data);
          this.bookCreat = { title: '', author: '', page: '', language: '', price: '' }; 
          this.showForm = false;
          this.getBookList();
        })
        .catch(error => {
          console.error('Error creating book:', error);
        });
    },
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
