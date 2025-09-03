<template>

  <v-data-table :headers="headers" :items="employees" class="elevation-1" density="comfortable" item-value="id">
    <!-- ✅ Slot for image column -->
    <template #item="{ item }">
      <tr>
        <td>
          <img v-if="item.data" :src="'data:image/png;base64,' + item.data"
            style="height:50px;width:50px;object-fit:cover;border-radius:50px;border:1px solid #ccc;padding: 3px;" />
        </td>
        <td>{{ item.id }}</td>
        <td>{{ item.firstName }}</td>
        <td>{{ item.email }}</td>
        <td>{{ item.puchInTiming }}</td>
        <td>{{ item.action }}</td>
        <td>
          <!-- Example actions -->
          <!-- <v-btn size="small" color="primary">Edit</v-btn>
        <v-btn size="small" color="error">Delete</v-btn> -->
        </td>
      </tr>
    </template>
  </v-data-table>

</template>
<script setup>
import { ref, onMounted } from "vue"
import axios from "axios"

// ✅ Table headers
const headers = [
  { title: "Employee Image", key: "data" },
  { title: "ID", key: "id" },
  { title: "Name", key: "firstName" },
  { title: "Email", key: "email" },
  { title: "Time", key: "puchInTiming" },
  { title: "Actions", key: "action", sortable: false },
]


// ✅ Reactive employees list
const employees = ref([])

// ✅ Fetch employees from API
const fetchEmployees = async () => {
  try {
    const response = await axios.get("http://localhost:9596/api/emp/allEmployeeList")
    employees.value = response.data
  } catch (error) {
    console.error("Error fetching employees:", error)
  }
}

// ✅ Call API when component mounts
onMounted(() => {
  fetchEmployees()
})
</script>
