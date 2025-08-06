const axios = require('axios');

const BASE_URL = 'https://reqres.in/api/users';

const userData = {
  name: 'Rajesh Kumar',
  job: 'QA Engineer'
};

async function createUser() {
  try {
    const response = await axios.post(BASE_URL, userData);
    if (response.status === 201) {
      console.log('✅ User created successfully');
      console.log(response.data);
      return response.data.id;
    }
  } catch (error) {
    console.error('❌ ERROR (Create):', error.response?.status, '-', error.response?.data);
    return null;
  }
}

async function getUser(userId) {
  try {
    // Note: This will likely 404 because reqres doesn't persist users.
    const response = await axios.get(`${BASE_URL}/${userId}`);
    console.log('✅ User fetched:');
    console.log(response.data);
  } catch (error) {
    console.error('⚠️ Cannot fetch user (expected for fake API):', error.response?.status, '-', error.response?.data);
  }
}

async function updateUser(userId) {
  const updatedData = {
    name: 'Rajesh QA',
    job: 'Senior QA Engineer'
  };

  try {
    const response = await axios.put(`${BASE_URL}/${userId}`, updatedData);
    console.log('✅ User updated successfully');
    console.log(response.data);
  } catch (error) {
    console.error('❌ ERROR (Update):', error.response?.status, '-', error.response?.data);
  }
}

(async () => {
  const userId = await createUser();
  if (userId) {
    await getUser(userId);
    await updateUser(userId);
  } else {
    console.log('❌ Stopping due to user creation failure');
  }
})();
