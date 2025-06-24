<template>
  <div style="padding: 20px;">
    <h1 style="text-align: center;">Book</h1>

    <!-- Buttons to toggle views -->
    <button @click="showForm = true" style="margin-right: 10px;">Create Button</button>
    <button @click="readBooks">Read Button</button>

    <!-- Create Form -->
    <div v-if="showForm" style="margin-top: 20px;">
      <form @submit.prevent="registerAnswer"
            style="border: 1px solid #ccc; border-radius: 8px; padding: 30px; max-width: 400px; background: #f9f9f9;">
        <label>
          Title:
          <input type="text" v-model="bookCreat.title" required />
        </label><br /><br />

        <label>
          Author:
          <input type="text" v-model="bookCreat.author" required />
        </label><br /><br />

        <label>
          Page:
          <input type="number" v-model="bookCreat.page" required />
        </label><br /><br />

        <label>
          Language:
          <input type="text" v-model="bookCreat.language" required />
        </label><br /><br />

        <label>
          Price:
          <input type="number" v-model="bookCreat.price" required />
        </label><br /><br />

        <button type="submit">Submit</button>
      </form>
    </div>

    <!-- Book List Table -->
    <div v-else style="margin-top: 20px;">
      <table border="1" cellpadding="8" cellspacing="0">
        <thead>
          <tr>
            <th>Id</th>
            <th>Title</th>
            <th>Author</th>
            <th>Pages</th>
            <th>Language</th>
            <th>Price</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(book, index) in books" :key="index">
            <td>{{ book.id }}</td>
            <td>{{ book.title }}</td>
            <td>{{ book.author }}</td>
            <td>{{ book.page }}</td>
            <td>{{ book.language }}</td>
            <td>{{ book.price }}</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>
<script>
import axios from "axios";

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
      books: [],
      showForm: true,
    };
  },
  methods: {
    registerAnswer() {
      axios.post('http://localhost:9596/save', this.bookCreat)
        .then(response => {
          if (response.data) {
            alert('Book saved successfully!');
            this.bookCreat = {
              title: '',
              author: '',
              page: '',
              language: '',
              price: '',
            };
            this.showForm = false;
            this.fetchBooks(); // Refresh list
          }
        })
        .catch(error => {
          console.error('Error saving book:', error);
        });
    },
    fetchBooks() {
      axios.get('http://localhost:9596/getAllBook')
        .then(response => {
          this.books = response.data;
        })
        .catch(error => {
          console.error('Error fetching books:', error);
        });
    },
    readBooks() {
      this.showForm = false;
      this.fetchBooks();
    }
  }
};
</script>