<template>
  <div class="login-container">
    <h2 v-if="step === 1">Đăng ký</h2>
    <h2 v-else>Xác thực hai lớp</h2>
    <form v-if="step === 1" @submit.prevent="handleRegister" class="login-form">
      <input v-model="username" placeholder="Username" />
      <input v-model="email" placeholder="Email hoặc số điện thoại" />
      <input type="password" v-model="password" placeholder="Password" />
      <input type="password" v-model="confirmPassword" placeholder="Nhập lại mật khẩu" />
      <button type="submit" @click="sendVerificationCode">Đăng ký</button>
    </form>
    <form v-else @submit.prevent="handleVerifyOtp" class="login-form">
      <input v-model="otp" placeholder="Nhập mã xác thực (OTP)" />
      <button type="submit">Xác thực</button>
    </form>
    <button class="register-btn" @click="goToLogin" v-if="step === 1">Đã có tài khoản? Đăng nhập</button>
    <transition name="fade">
      <div v-if="showToast" class="toast">{{ error }}</div>
    </transition>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
// import { register, verifyOtp } from '@/services/authService'; // Nếu có API

const username = ref('');
const email = ref('');
const password = ref('');
const confirmPassword = ref('');
const otp = ref('');
const error = ref('');
const showToast = ref(false);
const router = useRouter();
const step = ref(1); // 1: đăng ký, 2: nhập OTP

function goToLogin() {
  router.push('/login');
}

function showError(msg) {
  error.value = msg;
  showToast.value = true;
  setTimeout(() => { showToast.value = false; }, 2000);
}

async function handleRegister() {
  if (!username.value || !email.value || !password.value) {
    showError('Vui lòng nhập đầy đủ thông tin');
    return;
  }
  if (password.value !== confirmPassword.value) {
    showError('Mật khẩu không khớp');
    return;
  }
  // Gọi API đăng ký ở đây, backend sẽ gửi OTP về email/sdt
  // await register({ username: username.value, email: email.value, password: password.value });
  step.value = 2; // Chuyển sang bước nhập OTP
}

async function handleVerifyOtp() {
  if (!otp.value) {
    showError('Vui lòng nhập mã xác thực');
    return;
  }
  // Gọi API xác thực OTP ở đây
  // const result = await verifyOtp({ username: username.value, otp: otp.value });
  // if (result.success) {
  //   router.push('/login');
  // } else {
  //   showError('Mã xác thực không đúng');
  // }
  // Demo: giả sử luôn đúng
  router.push('/login');
}

 async function sendVerificationCode  (email)  {
  try {

    const response = await axios.post(`${login.API_URL}login`, { email : email.value });
    message.value = res.data.message
  } catch (err) {
    message.value = err.response?.data || 'Gửi mã thất bại!'
  }
}
</script>
<style scoped>
/* Dùng lại style của LoginView */
.login-container {
  max-width: 350px;
  margin: 80px auto;
  padding: 32px 24px;
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 4px 24px rgba(0,0,0,0.08);
  text-align: center;
}
.login-form {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.login-form input {
  padding: 10px 12px;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  font-size: 16px;
  outline: none;
  transition: border 0.2s;
}
.login-form input:focus {
  border-color: #42b983;
}
.login-form button {
  padding: 10px 0;
  background: #42b983;
  color: #fff;
  border: none;
  border-radius: 6px;
  font-size: 16px;
  cursor: pointer;
  transition: background 0.2s;
}
.login-form button:hover {
  background: #369870;
}
.register-btn {
  margin-top: 16px;
  background: #fff;
  color: #42b983;
  border: 1px solid #42b983;
  border-radius: 6px;
  padding: 10px 0;
  width: 100%;
  font-size: 16px;
  cursor: pointer;
  transition: background 0.2s, color 0.2s;
}
.register-btn:hover {
  background: #42b983;
  color: #fff;
}
.toast {
  margin-top: 18px;
  padding: 10px 18px;
  background: #ff4d4f;
  color: #fff;
  border-radius: 6px;
  font-size: 15px;
  box-shadow: 0 2px 8px rgba(255,77,79,0.15);
  animation: shake 0.3s;
}
.fade-enter-active, .fade-leave-active {
  transition: opacity 0.4s;
}
.fade-enter-from, .fade-leave-to {
  opacity: 0;
}
@keyframes shake {
  10%, 90% { transform: translateX(-2px); }
  20%, 80% { transform: translateX(4px); }
  30%, 50%, 70% { transform: translateX(-8px); }
  40%, 60% { transform: translateX(8px); }
}
</style>