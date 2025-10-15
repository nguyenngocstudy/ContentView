<template>
  <div class="login-container">
    <h2>Đăng nhập</h2>
    <form @submit.prevent="handleLogin" class="login-form">
      <input v-model="username" placeholder="Username" />
      <input type="password" v-model="password" placeholder="Password" />
      <button type="submit">Đăng nhập</button>
    </form>
    <button class="register-btn" @click="goToRegister">Đăng ký</button>
    <transition name="fade">
      <div v-if="showToast" class="toast">{{ error }}</div>
    </transition>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { login } from '@/services/authService';
import { useRouter } from 'vue-router';
import SHA256 from 'crypto-js/sha256';

const username = ref('');
const password = ref('');
const error = ref('');
const showToast = ref(false);
const router = useRouter();

function goToRegister() {
  router.push('/register');
}

async function handleLogin() {
  debugger;
  if (!validateInput()) return;
  try {
    const hashedPassword = hashPassword(password.value);
    await login(username.value, hashedPassword);
    localStorage.setItem('isLoggedIn', 'true');
    router.push('/dashboard');
  } catch (err) {
    showError('Tài khoản hoặc mật khẩu không chính xác');
  }
}

function validateInput() {
  if (!username.value || !password.value) {
    showError('Vui lòng nhập đầy đủ tài khoản và mật khẩu');
    return false;
  }
  if (password.value.length < 6) {
    showError('Mật khẩu phải có ít nhất 6 ký tự');
    return false;
  }
  return true;
}

function hashPassword(pw) {
  return SHA256(pw).toString();
}

function showError(msg) {
  error.value = msg;
  showToast.value = true;
  setTimeout(() => {
    showToast.value = false;
  }, 2000);
}
</script>

<style scoped>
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
</style>