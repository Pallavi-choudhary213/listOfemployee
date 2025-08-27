<template>
  <v-container class="fill-height d-flex align-center justify-center">
    <v-card class="pa-6" max-width="400" elevation="10">
      <v-card-title class="text-h5 mb-4 justify-center">Create Your Account</v-card-title>

      <v-form @submit.prevent="signUp" ref="addressForm" v-model="formValid">
        <v-text-field v-model="username" label="Username" prepend-inner-icon="mdi-account" required class="mb-3" />

        <v-text-field v-model="email" label="Email" prepend-inner-icon="mdi-email-outline" type="email" required
          class="mb-3" />

        <v-text-field v-model="password" label="Password" prepend-inner-icon="mdi-lock-outline" type="password" required
          class="mb-4" />

        <v-btn type="submit" color="primary" block>
          Sign Up
        </v-btn>
      </v-form>
    </v-card>
  </v-container>
</template>

<script>
import axios from 'axios';

export default {
  data() {
    return {
      username: '',
      email: '',
      password: '',
      message: null,
      formValid: false,
      rulesRequired:{
				required: value => !!value || this.$t('fieldCannotBeEmpty')
			},
    };
    
  },
  methods: {
    signUp() {
     axios.post('http://localhost:9596/api/auth/register', {
        username: this.username,
        email: this.email,
        password: this.password,
      })
        .then(() => {
          this.message = 'Sign up successful!';
          this.username = '';
          this.email = '';
          this.password = '';
        })
        .catch(() => {
          this.message = 'Something went wrong. Please try again.';
        });
    }
  }
};
</script>
