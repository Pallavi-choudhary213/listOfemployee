<template>
  <v-container>
    <v-card class="pa-6" max-width="500" elevation="10">
      <v-card-title class="text-h5">Registration Page</v-card-title>

      <v-form @submit.prevent="registration" ref="addressForm" v-model="formValid">
        <!-- First Name -->
        <v-text-field v-model="form.firstName" label="First Name" prepend-inner-icon="mdi-account" type="text" required
          class="mb-3" />

        <!-- Last Name -->
        <v-text-field v-model="form.lastName" label="Last Name" prepend-inner-icon="mdi-account" type="text" required
          class="mb-3" />

        <!-- Email -->
        <v-text-field v-model="form.email" label="Email" prepend-inner-icon="mdi-email-outline" type="email" required
          class="mb-3" />

        <!-- Age -->
        <v-text-field v-model="form.age" label="Age" prepend-inner-icon="mdi-cake" type="number" required
          class="mb-3" />

        <!-- Phone Number -->
        <v-text-field v-model="form.phoneNumber" label="Phone Number" prepend-inner-icon="mdi-phone" type="tel" required
          class="mb-3" />

        <!-- Address -->
        <v-text-field v-model="form.address" label="Address" prepend-inner-icon="mdi-home" type="text" required
          class="mb-3" />

        <!-- Salary -->
        <v-text-field v-model="form.salary" label="Salary" prepend-inner-icon="mdi-currency-inr" type="number" required
          class="mb-3" />

        <!-- PF Number -->
        <v-text-field v-model="form.pfNumber" label="PF Number" prepend-inner-icon="mdi-identifier" type="text" required
          class="mb-3" />

        <!-- File Upload -->
        <!-- <v-file-input label="Upload Image" accept="image/*" @change="onFileChange" prepend-icon="mdi-file" required /> -->
        <!-- <v-file-input label="Upload Image" v-model="imageUpload" accept="image/*" /> -->
        <v-file-input v-model="imageUpload" label="Upload Employee Image" accept="image/*"
          prepend-icon="mdi-image"></v-file-input>

        <!-- Date Picker -->
        <v-text-field v-model="form.dateOfJoining" label="Select Date" type="date" outlined class="mb-4"></v-text-field>

        <!-- Time Picker -->
        <v-text-field v-model="form.puchInTiming" label="Select Time" type="time" outlined class="mb-4"></v-text-field>


        <!-- Submit Button -->
        <v-btn type="submit" color="primary" block>Registration</v-btn>
      </v-form>
    </v-card>
  </v-container>
</template>

<script>
import axios from 'axios';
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
        puchInTiming:"",
        dateOfJoining:""
      },
      imageUpload: null,
    };
  },
  methods: {

    //    async registration() {
    //   if (this.formValid) {
    //     let formData = new FormData();
    //     formData.append("employee", new Blob([JSON.stringify(this.form)], { type: "application/json" }));
    //     formData.append("file", this.imageUpload); // 👈 actual file object

    //     try {
    //       const response = await axios.post("http://localhost:9596/api/emp/create", formData, {
    //         headers: {
    //           "Content-Type": "multipart/form-data",
    //         },
    //       });
    //       console.log("Saved:", response.data);
    //     } catch (error) {
    //       console.error("Error:", error);
    //     }
    //   }
    // }

    async registration() {
      try {
        // Step 1: Create employee
        const empRes = await axios.post("http://localhost:9596/api/emp/employees", this.form);
        const empId = empRes.data.id;
        console.log("id...............", empRes.data.id)
        // Step 2: Upload image
        if (this.imageUpload) {
          const formData = new FormData();
          formData.append("imageUpload", this.imageUpload); // must match @RequestParam("imageUpload")

          await axios.post(`http://localhost:9596/api/emp/employees/${empId}/uploadImage`, formData, {
            headers: { "Content-Type": "multipart/form-data" },
          });
        }

        alert("Employee registered successfully!");
      } catch (error) {
        console.error("Error:", error);
      }
    }

  }

};
</script>
