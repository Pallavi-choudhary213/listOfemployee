<template>
  <v-container class="fill-height d-flex align-center justify-center">
    <v-card class="pa-6" max-width="400">
      <v-card-title class="text-h5 mb-3">Login Your Account</v-card-title>

      <v-form @submit.prevent="loginButton">
        <v-text-field label="Email" type="email" required v-model="email" />
        <v-text-field label="Password" type="password" required v-model="password" />
        <v-btn type="submit" color="primary" block>Login</v-btn>
      </v-form>

      <v-alert v-if="error" type="error" class="mt-3">
        {{ error }}
      </v-alert>
    </v-card>
  </v-container>
</template>

<script>
import axios from 'axios';

export default {
  data() {
    return {
      email: '',
      password: '',
      username:'',
      error: null,
    };
  },
  methods: {
  loginButton() {
    axios.post('http://localhost:9596/api/auth/login', {
      email: this.email,
      password: this.password
    })
    .then(response => {
      const token = response.data;
      localStorage.setItem("access_token", token);
      this.$router.push('/mydashboard'); // ✅ this now matches the router config
    })
    .catch(error => {
      console.error("Login failed", error);
      alert("Invalid login credentials!");
    });
  }


  },
};
</script>
