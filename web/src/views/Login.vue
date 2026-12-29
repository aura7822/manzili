<script setup>
import { computed, onMounted, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import Icon from '../components/Icon.vue';
import Modal from '../components/Modal.vue';
import { api, setSession } from '../api.js';
import { randomQuote } from '../quotes.js';

const router = useRouter();
const expired = useRoute().query.expired;
const quote = randomQuote();

const email = ref('admin@manzili.property');
const password = ref('manzili254');
const showPassword = ref(false);
const error = ref(expired ? 'Your session ended. Please sign in again.' : '');
const busy = ref(false);
const role = ref('landlord');
const showRegister = ref(false);
const registerName = ref('');
const registerEmail = ref('');
const registerPassword = ref('');
const registerConfirmPassword = ref('');
const showRegisterPassword = ref(false);
const registrationVerificationCode = ref('');
const verificationRequired = ref(false);
const registerError = ref('');
const registerBusy = ref(false);

const canSignIn = computed(() => !busy.value);

onMounted(() => {
  const username = 'admin@manzili.property';
  const pass = 'manzili254';
  email.value = username;
  password.value = pass;
});

async function submit() {
  if (!email.value || !password.value) {
    error.value = 'Please enter your email and password.';
    return;
  }
  error.value = '';
  busy.value = true;
  try {
    const { token, user } = await api('/auth/login', { method: 'POST', body: { email: email.value, password: password.value, role: role.value } });
    setSession(token, user);
    router.push('/');
  } catch (e) {
    error.value = e.message;
  } finally {
    busy.value = false;
  }
}

function openRegister() {
  showRegister.value = true;
  registerError.value = '';
}

function closeRegister() {
  showRegister.value = false;
  registerName.value = '';
  registerEmail.value = '';
  registerPassword.value = '';
  registerConfirmPassword.value = '';
  showRegisterPassword.value = false;
  registrationVerificationCode.value = '';
  verificationRequired.value = false;
  registerError.value = '';
}

async function submitRegister() {
  const fullName = registerName.value.trim();
  const emailAddress = registerEmail.value.trim();
  const newPassword = registerPassword.value;
  if (!fullName || !emailAddress || !newPassword || !registerConfirmPassword.value) {
    registerError.value = 'Please fill in your name, email and both password fields.';
    return;
  }
  if (newPassword.length < 8) {
    registerError.value = 'Choose a password with at least 8 characters.';
    return;
  }
  if (newPassword !== registerConfirmPassword.value) {
    registerError.value = 'The passwords do not match.';
    return;
  }
  if (!verificationRequired.value) {
    verificationRequired.value = true;
    registerError.value = '';
    return;
  }
  if (!/^\d{6}$/.test(registrationVerificationCode.value)) {
    registerError.value = 'Enter the 6-digit identity verification code.';
    return;
  }

  registerBusy.value = true;
  registerError.value = '';
  try {
    const { token, user } = await api('/auth/register', { method: 'POST', body: { full_name: fullName, email: emailAddress, password: newPassword, verification_code: registrationVerificationCode.value } });
    setSession(token, user);
    closeRegister();
    router.push('/');
  } catch (e) {
    registerError.value = e.message;
  } finally {
    registerBusy.value = false;
  }
}
</script>

<template>
  <div class="login-wrap">
    <div class="card login-card">
      <h1 class="script-title">Manzili Mkononi</h1>
      <blockquote class="quote">
        &ldquo;{{ quote.text }}&rdquo;
        <cite>{{ quote.by }}</cite>
      </blockquote>

      <div v-if="error" class="banner error" role="alert">{{ error }}</div>
      <label class="field">Email
        <input v-model="email" type="email" autocomplete="username" placeholder="you@example.com" @keyup.enter="submit" />
      </label>
      <label class="field">Password
        <span class="input-wrap" style="display: block">
          <input v-model="password" :type="showPassword ? 'text' : 'password'" autocomplete="current-password" placeholder="Your password" @keyup.enter="submit" />
          <button type="button" class="eye" :aria-label="showPassword ? 'Hide password' : 'Show password'" :aria-pressed="showPassword" @click="showPassword = !showPassword">
            <Icon :name="showPassword ? 'eyeoff' : 'eye'" :size="20" />
          </button>
        </span>
      </label>

      <div v-if="busy" class="banner loading" role="status" aria-live="polite">
        <span class="loading-dot" aria-hidden="true"></span>
        Loading database...
      </div>
      <div class="role-picker" aria-label="Login role">
        <button type="button" class="role-option" :class="{ active: role === 'landlord' }" :aria-pressed="role === 'landlord'" @click="role = 'landlord'">Landlord</button>
        <button type="button" class="role-option" :class="{ active: role === 'caretaker' }" :aria-pressed="role === 'caretaker'" @click="role = 'caretaker'">Caretaker</button>
      </div>

      <div style="display: flex; gap: 8px; margin-bottom: 12px;">
        <button type="button" class="btn sm login-add" aria-label="Create landlord account" title="Create landlord account" @click="openRegister">+</button>
      </div>
      <button class="btn primary block" :class="{ busy }" :disabled="!canSignIn" @click="submit">
        <span v-if="busy">Signing in...</span>
        <span v-else>Sign in</span>
      </button>
    </div>
  </div>

  <Modal v-if="showRegister" title="Create landlord account" @close="closeRegister">
    <div class="modal-copy">
      <p>Create a separate landlord account to keep your property portfolio and tenant records private.</p>
      <label class="field">Full name
        <input v-model="registerName" type="text" autocomplete="name" placeholder="Your full name" @keyup.enter="submitRegister" />
      </label>
      <label class="field">Email
        <input v-model="registerEmail" type="email" autocomplete="email" placeholder="you@example.com" @keyup.enter="submitRegister" />
      </label>
      <label class="field">Password
        <span class="input-wrap" style="display: block">
          <input v-model="registerPassword" :type="showRegisterPassword ? 'text' : 'password'" autocomplete="new-password" placeholder="At least 8 characters" @keyup.enter="submitRegister" />
          <button type="button" class="eye" :aria-label="showRegisterPassword ? 'Hide account password' : 'Show account password'" :aria-pressed="showRegisterPassword" @click="showRegisterPassword = !showRegisterPassword">
            <Icon :name="showRegisterPassword ? 'eyeoff' : 'eye'" :size="20" />
          </button>
        </span>
      </label>
      <label class="field">Confirm password
        <input v-model="registerConfirmPassword" :type="showRegisterPassword ? 'text' : 'password'" autocomplete="new-password" placeholder="Enter your password again" @keyup.enter="submitRegister" />
      </label>
      <div v-if="verificationRequired" class="verification-step">
        <p>Identity verification: enter the 6-digit code provided by the account owner.</p>
        <label class="field">Verification code
          <input v-model="registrationVerificationCode" type="password" inputmode="numeric" autocomplete="one-time-code" maxlength="6" placeholder="6-digit code" @keyup.enter="submitRegister" />
        </label>
      </div>
      <p v-if="registerError" class="banner error" role="alert">{{ registerError }}</p>
    </div>
    <footer>
      <button class="btn" @click="closeRegister">Cancel</button>
      <button class="btn primary" :disabled="registerBusy" @click="submitRegister">
        {{ registerBusy ? 'Creating...' : verificationRequired ? 'Verify & create account' : 'Create account' }}
      </button>
    </footer>
  </Modal>
</template>
