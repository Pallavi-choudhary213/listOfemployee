<template>
  <v-container class="d-flex justify-center align-center" fluid>
    <v-card class="pa-6 rounded-xl shadow-lg" max-width="600" elevation="8">
      <!-- Title -->
      <v-card-title class="text-h5 font-weight-bold text-center mb-4">
        📝 Employee Registration
      </v-card-title>

      <!-- Form -->
      <v-form @submit.prevent="registration" ref="addressForm" v-model="formValid">
        <v-row dense>
          <!-- First & Last Name -->
          <v-col cols="12" sm="6">
            <v-text-field
              v-model="form.firstName"
              label="First Name"
              prepend-inner-icon="mdi-account"
              required
            />
          </v-col>
          <v-col cols="12" sm="6">
            <v-text-field
              v-model="form.lastName"
              label="Last Name"
              prepend-inner-icon="mdi-account"
              required
            />
          </v-col>

          <!-- Email -->
          <v-col cols="12">
            <v-text-field
              v-model="form.email"
              label="Email"
              prepend-inner-icon="mdi-email-outline"
              type="email"
              required
            />
          </v-col>

          <!-- Age & Phone -->
          <v-col cols="12" sm="6">
            <v-text-field
              v-model="form.age"
              label="Age"
              prepend-inner-icon="mdi-cake"
              type="number"
              required
            />
          </v-col>
          <v-col cols="12" sm="6">
            <v-text-field
              v-model="form.phoneNumber"
              label="Phone Number"
              prepend-inner-icon="mdi-phone"
              type="tel"
              required
            />
          </v-col>

          <!-- Address -->
          <v-col cols="12">
            <v-text-field
              v-model="form.address"
              label="Address"
              prepend-inner-icon="mdi-home"
              required
            />
          </v-col>

          <!-- Salary & PF Number -->
          <v-col cols="12" sm="6">
            <v-text-field
              v-model="form.salary"
              label="Salary"
              prepend-inner-icon="mdi-currency-inr"
              type="number"
              required
            />
          </v-col>
          <v-col cols="12" sm="6">
            <v-text-field
              v-model="form.pfNumber"
              label="PF Number"
              prepend-inner-icon="mdi-identifier"
              required
            />
          </v-col>

          <!-- Date & Time -->
          <v-col cols="12" sm="6">
            <v-text-field
              v-model="form.dateOfJoining"
              label="Date of Joining"
              type="date"
              prepend-inner-icon="mdi-calendar"
              outlined
            />
          </v-col>
          <v-col cols="12" sm="6">
            <v-text-field
              v-model="form.puchInTiming"
              label="Punch-in Time"
              type="time"
              prepend-inner-icon="mdi-clock"
              outlined
            />
          </v-col>

          <!-- File Upload -->
          <v-col cols="12">
            <v-file-input
              v-model="imageUpload"
              label="Upload Employee Image"
              accept="image/*"
              prepend-icon="mdi-image"
              outlined
              show-size
            />
          </v-col>
        </v-row>

        <!-- Submit Button -->
        <v-btn
          type="submit"
          color="primary"
          block
          class="mt-4 py-3 text-subtitle-1"
          elevation="3"
        >
          Register Employee
        </v-btn>
      </v-form>
    </v-card>
  </v-container>
</template>

<script>
import axios from "axios";

export default {
  name: "RegistrationPage",
  data() {
    return {
      formValid: false,
      form: {
        firstName: "",
        lastName: "",
        email: "",
        age: "",
        phoneNumber: "",
        address: "",
        salary: "",
        pfNumber: "",
        puchInTiming: "",
        dateOfJoining: "",
      },
      imageUpload: null,
    };
  },
  methods: {
    async registration() {
      try {
        // Step 1: Create employee
        const empRes = await axios.post(
          "http://localhost:9596/api/emp/employees",
          this.form
        );
        const empId = empRes.data.id;

        // Step 2: Upload image if available
        if (this.imageUpload) {
          const formData = new FormData();
          formData.append("imageUpload", this.imageUpload);

          await axios.post(
            `http://localhost:9596/api/emp/employees/${empId}/uploadImage`,
            formData,
            { headers: { "Content-Type": "multipart/form-data" } }
          );
        }

        alert("✅ Employee registered successfully!");
      } catch (error) {
        console.error("❌ Error:", error);
      }
    },
  },
};
</script>
