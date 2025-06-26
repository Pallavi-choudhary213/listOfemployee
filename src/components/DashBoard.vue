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
          <input type="text" v-model="bookCreat.page" required />
        </label><br /><br />

        <label>
          Language:
          <input type="text" v-model="bookCreat.language" required />
        </label><br /><br />

        <label>
          Price:
          <input type="text" v-model="bookCreat.price" required />
        </label><br /><br />

        <button type="submit" @click="updateBook">Submit</button>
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
            <th>Edit</th>
            <th>Delete</th>
            <th> Selected item
              <button @click="deleteSelectedItem">Delete Selected Item</button>
            </th>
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
            <td> <button @click="openEditForm(book)"><i class="fa fa-edit"></i></button>
            </td>
            <td>
             <button @click="deleteBook(book)"> <i class="fa fa-trash"></i></button>
            </td>
            <td><input  :value="book.id" v-model="selectedIds" type="checkbox"/></td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>
<script>
import axios from "axios";
import '@fortawesome/fontawesome-free/css/all.css'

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
      selectedIds:[],
      showForm: true,
      selectedBook: null
    };
  },
  methods: {
    registerAnswer() {
      axios.post('http://localhost:9596/save', this.bookCreat)        //save book
        .then(response => {
          if (response.data) {
            // alert('Book saved successfully!');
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
      axios.get('http://localhost:9596/getAllBook')             //Fetch all books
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
    },
    openEditForm(book) {
      if (!book || !book.id) {
        console.error("Book ID not found!");
        return;
      }

      this.showForm = true;
      this.selectedBook = book;
      axios.get(`http://localhost:9596/book/${book.id}`)       //get book by id 
        .then(response => {
          const data = response.data;
          console.log("response", response.data)
          this.bookCreat = {
            id: data.id,
            title: data.title,
            author: data.author,
            page: data.page,
            language: data.language,
            price: data.price
          };
        })
        .catch(error => {
          console.error("Failed to fetch book:", error.response?.data || error.message);
        });
    },
    updateBook() {
      console.log("Update function called");
      let updated = this.bookCreat;

      if (!updated.id) {
        console.error("No ID found for update");
        return;
      }
      axios.put(`http://localhost:9596/update/${updated.id}`, updated)
        .then(response => {
          if (response.data === "success") {
            alert("Book updated successfully");
            this.showForm = false;
            // Reset form
            this.bookCreat = {
              title: '',
              author: '',
              page: '',
              language: '',
              price: ''
            };
            this.showForm = false;
          }
        })

    },
    deleteBook(book){
      axios.delete(`http://localhost:9596/delete/${book.id}`)
       .then(response => {
        console.log("delete successfully",response)
         this.showForm = true;
            // Reset form
            this.bookCreat = {
              title: '',
              author: '',
              page: '',
              language: '',
              price: ''
            };
       })
    },
    deleteSelectedItem(){
       axios.delete(`http://localhost:9596/deleteAll`, {
        data: this.selectedIds
      })
      .then(response => {
        alert(response.data);
        // remove deleted books from local list
        this.books = this.books.filter(book => !this.selectedIds.includes(book.id));
        this.selectedIds = [];
      })
      .catch(error => {
        console.error("Error deleting books:", error);
      });
    
    }
  }
};
</script>