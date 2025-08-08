<template>
  <v-container class="fill-height d-flex align-center justify-center">
    <v-card class="pa-6" max-width="400" elevation="10">
      <v-card-title class="text-h5 mb-3 justify-center">Login to Your Account</v-card-title>

      <v-form @submit.prevent="loginButton" ref="loginForm">
        <v-text-field v-model="email" label="Email" prepend-inner-icon="mdi-email-outline" type="email" required
          class="mb-4" />

        <v-text-field v-model="password" label="Password" prepend-inner-icon="mdi-lock-outline" type="password" required
          class="mb-4" />

        <v-btn type="submit" color="primary" block class="mb-3">
          Login
        </v-btn>

        <v-row justify="center">
          <span class="text-caption">Don't have an account?</span>
        </v-row>

        <v-btn color="secondary" block class="mt-2" @click="goToSignup">
          Sign Up
        </v-btn>
      </v-form>

      <v-alert v-if="error" type="error" class="mt-4">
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
      error: null,
    };
  },
  methods: {
    loginButton() {
      axios.post('http://localhost:9596/api/auth/login', {
        email: this.email,
        password: this.password,
      })
        .then(response => {
          const token = response.data;
          localStorage.setItem("access_token", token);
          this.$router.push('/mydashboard');
        })
        .catch(() => {
          this.error = "Invalid login credentials!";
        });
    },
    goToSignup() {
      this.$router.push('/signupPage');

    },
  },
};
</script>

<style scoped>
.text-caption {
  font-size: 0.9rem;
  color: #777;
}
</style>
