<script setup lang="ts">
definePageMeta({ layout: 'auth' });

const name = ref('');
const email = ref('');
const password = ref('');
const confirmPassword = ref('');
const error = ref('');
const loading = ref(false);
const { register } = useAuth();

const submit = async () => {
  error.value = '';
  if (password.value !== confirmPassword.value) {
    error.value = 'Passwords do not match';
    return;
  }
  if (password.value.length < 6) {
    error.value = 'Password must be at least 6 characters';
    return;
  }
  loading.value = true;
  try {
    await register(name.value, email.value, password.value);
    navigateTo('/');
  } catch (e) {
    error.value = e instanceof Error ? e.message : 'Registration failed';
  } finally {
    loading.value = false;
  }
};
</script>

<template>
  <div class="auth-card">
    <div class="auth-brand">
      <span class="icon"> ♤  </span>
      <h1>Create admin account</h1>
      <p>Register to manage ACEPlay content</p>
    </div>

    <form class="auth-form" @submit.prevent="submit">
      <p v-if="error" class="error">{{ error }}</p>

      <label>
        Full name
        <input v-model="name" type="text" required autocomplete="name" />
      </label>

      <label>
        Email
        <input v-model="email" type="email" required autocomplete="email" />
      </label>

      <label>
        Password
        <input v-model="password" type="password" required autocomplete="new-password" />
      </label>

      <label>
        Confirm password
        <input v-model="confirmPassword" type="password" required autocomplete="new-password" />
      </label>

      <button type="submit" class="btn-primary" :disabled="loading">
        {{ loading ? 'Creating account…' : 'Register' }}
      </button>
    </form>

    <p class="auth-footer">
      Already have an account?
      <NuxtLink to="/login">Sign in</NuxtLink>
    </p>
  </div>
</template>

<style scoped>
.auth-card {
  width: 100%;
  max-width: 400px;
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 12px;
  padding: 2rem;
}

.auth-brand {
  text-align: center;
  margin-bottom: 1.5rem;
}

.auth-brand .icon {
  font-size: 2rem;
}

.auth-brand h1 {
  margin: 0.5rem 0 0.25rem;
  font-size: 1.35rem;
}

.auth-brand p {
  margin: 0;
  color: var(--muted);
  font-size: 0.9rem;
}

.auth-form {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.auth-form label {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  font-size: 0.85rem;
  color: var(--muted);
}

.auth-form input {
  padding: 0.6rem 0.75rem;
  background: var(--bg);
  border: 1px solid var(--border);
  border-radius: 6px;
  color: var(--text);
}

.btn-primary {
  margin-top: 0.5rem;
  padding: 0.65rem;
  background: var(--accent);
  color: white;
  border: none;
  border-radius: 6px;
  font-weight: 600;
}

.btn-primary:disabled {
  opacity: 0.6;
}

.error {
  background: rgba(239, 68, 68, 0.15);
  border: 1px solid var(--danger);
  color: #fca5a5;
  padding: 0.6rem 0.75rem;
  border-radius: 6px;
  margin: 0;
  font-size: 0.9rem;
}

.auth-footer {
  text-align: center;
  margin: 1.25rem 0 0;
  font-size: 0.9rem;
  color: var(--muted);
}
</style>
