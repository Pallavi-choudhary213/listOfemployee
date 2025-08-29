<template>
  <v-app>
    <v-navigation-drawer app permanent width="260">
      <v-list>
        <v-list-item prepend-icon="mdi-magnify" title="Search" />
        <v-divider></v-divider>
        <v-list-item prepend-icon="mdi-beach" title="Leave" />
        <v-list-item prepend-icon="mdi-clock-time-four" title="Time" />
        <v-list-item prepend-icon="mdi-account" title="My Info" />
        <v-list-item prepend-icon="mdi-star" title="Performance" />
        <v-list-item prepend-icon="mdi-home" title="Dashboard" class="bg-primary text-white rounded-lg mt-2" />
        <v-list-item prepend-icon="mdi-account-multiple" title="Directory" />
      </v-list>
    </v-navigation-drawer>

    <v-main class="bg-grey-lighten-5 pa-6">
      <v-container fluid>
        <v-row>
          <v-col cols="12" md="4">
            <v-card>
              <v-card-title>
                <v-icon class="mr-2">mdi-clock-time-four</v-icon>
                Time at Work
              </v-card-title>
              <v-card-text>
                <div class="d-flex align-center">
                  <v-avatar size="40" class="mr-3">
                    <v-icon>mdi-account</v-icon>
                  </v-avatar>
                  <div>
                    <strong>Not Punched In</strong>
                  </div>
                </div>

                <v-row class="mt-2" dense>
                  <v-col v-for="day in ['Mon','Tue','Wed','Thu','Fri','Sat','Sun']" :key="day">
                    <v-sheet color="grey-lighten-3" class="pa-3 text-center rounded-lg">{{ day }}</v-sheet>
                  </v-col>
                </v-row>
              </v-card-text>
            </v-card>
          </v-col>

          <v-col cols="12" md="4">
            <v-card class="h-100 d-flex align-center justify-center">
              <div class="text-center" @click="addUser()">
               Add User
                
              </div>
            </v-card>
            </v-col>
             <v-col cols="12" md="4">
            <v-card class="h-100 d-flex align-center justify-center">
              <div class="text-center" @click="listUser()">
               List of all Employee
                
              </div>
            </v-card>
          </v-col>

          <v-col cols="12" md="4">
            <v-card>
              <v-card-title>
                <v-icon class="mr-2">mdi-flash</v-icon>
                Quick Launch
              </v-card-title>
              <v-card-text class="d-flex justify-space-around">
                <div class="text-center">
                  <v-avatar size="50" class="mb-1" color="grey-lighten-3">
                    <v-icon size="28">mdi-login</v-icon>
                  </v-avatar>
                  <div class="text-caption">Apply Leave</div>
                </div>
                <div class="text-center">
                  <v-avatar size="50" class="mb-1" color="grey-lighten-3">
                    <v-icon size="28">mdi-palm-tree</v-icon>
                  </v-avatar>
                  <div class="text-caption">My Leave</div>
                </div>
                <div class="text-center">
                  <v-avatar size="50" class="mb-1" color="grey-lighten-3">
                    <v-icon size="28">mdi-clock-outline</v-icon>
                  </v-avatar>
                  <div class="text-caption">My Timesheet</div>
                </div>
              </v-card-text>
            </v-card>
          </v-col>
        </v-row>

        <!-- <v-row>
          <v-col cols="12" md="4">
            <v-card>
              <v-card-title>
                <v-icon class="mr-2">mdi-account-multiple</v-icon>
                Employees on Leave Today
              </v-card-title>
              <v-card-text>
                <v-list-item v-for="(employee, index) in leaveEmployees" :key="index">
                  <v-avatar class="mr-3" size="32">
                    <v-icon>mdi-account</v-icon>
                  </v-avatar>
                  <v-list-item-title>{{ employee.name }}</v-list-item-title>
                  <v-list-item-subtitle>{{ employee.id }}</v-list-item-subtitle>
                </v-list-item>
              </v-card-text>
            </v-card>
          </v-col>
        </v-row> -->
      </v-container>
    </v-main>
  </v-app>
</template>

<script>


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
    addUser(){
      this.$router.push('/RegistrationPage');
    },
    listUser(){
      this.$router.push('/EmployeeList');
    }
  }
}
    


</script>
