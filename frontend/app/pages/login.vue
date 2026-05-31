<script setup lang="ts">
definePageMeta({ layout: 'auth' });

const email = ref('');
const password = ref('');
const error = ref('');
const loading = ref(false);
const { login } = useAuth();

const submit = async () => {
  error.value = '';
  loading.value = true;
  try {
    await login(email.value, password.value);
    navigateTo('/');
  } catch (e) {
    error.value = e instanceof Error ? e.message : 'Login failed';
  } finally {
    loading.value = false;
  }
};
</script>

<template>
  <div class="auth-card">
    <div class="auth-brand">
      <span class="icon">♤</span>
      <h1>ACEPlay Admin</h1>
      <p>Sign in to manage ACEPlay content</p>
    </div>

    <form class="auth-form" @submit.prevent="submit">
      <p v-if="error" class="error">{{ error }}</p>

      <label>
        Email
        <input v-model="email" type="email" required autocomplete="email" />
      </label>

      <label>
        Password
        <input v-model="password" type="password" required autocomplete="current-password" />
      </label>

      <button type="submit" class="btn-primary" :disabled="loading">
        {{ loading ? 'Signing in…' : 'Sign in' }}
      </button>
    </form>

    <p class="auth-footer">
      No account?
      <NuxtLink to="/register">Register</NuxtLink>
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
