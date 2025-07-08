<template>
  <v-app>
    <DashBoard />
    <BookList/>
  </v-app>
</template>

<script>
import DashBoard from './components/DashBoard.vue';
import BookList from './components/BookList.vue';

export default {
  components: {
    DashBoard,
    BookList
  }
}
</script>
