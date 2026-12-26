<script setup>
import { computed, onMounted, ref } from 'vue';
import Icon from './Icon.vue';
import Modal from './Modal.vue';
import { api } from '../api.js';
import { notify } from '../toast.js';

const emit = defineEmits(['close']);
const properties = ref([]);
const caretakers = ref([]);
const catalog = ref([]);
const fullName = ref('');
const email = ref('');
const password = ref('');
const propertyIds = ref([]);
const permissions = ref([]);
const editingId = ref('');
const loading = ref(true);
const saving = ref(false);
const error = ref('');

const groups = computed(() => catalog.value.reduce((acc, item) => {
  (acc[item.section] ??= []).push(item);
  return acc;
}, {}));

async function load() {
  loading.value = true;
  try {
    [properties.value, caretakers.value, catalog.value] = await Promise.all([
      api('/properties'), api('/caretakers'), api('/caretakers/permissions'),
    ]);
  } catch (e) {
    error.value = e.message;
  } finally {
    loading.value = false;
  }
}

function toggle(list, value) {
  return list.includes(value) ? list.filter((item) => item !== value) : [...list, value];
}

async function createCaretaker() {
  error.value = '';
  if (!propertyIds.value.length) { error.value = 'Assign at least one property.'; return; }
  if (!permissions.value.length) { error.value = 'Select at least one permission.'; return; }
  saving.value = true;
  try {
    if (editingId.value) {
      await api(`/caretakers/${editingId.value}`, { method: 'PATCH', body: { property_ids: propertyIds.value, permissions: permissions.value } });
      notify.success('Caretaker access updated.');
    } else {
      await api('/caretakers', {
        method: 'POST',
        body: { full_name: fullName.value, email: email.value, password: password.value, property_ids: propertyIds.value, permissions: permissions.value },
      });
      notify.success('Caretaker account created. Share the login credentials securely.');
    }
    fullName.value = '';
    email.value = '';
    password.value = '';
    propertyIds.value = [];
    permissions.value = [];
    editingId.value = '';
    await load();
  } catch (e) {
    error.value = e.message;
  } finally {
    saving.value = false;
  }
}

function editAccess(person) {
  editingId.value = person.id;
  propertyIds.value = person.properties.map((property) => property.id);
  permissions.value = [...person.permissions];
  error.value = '';
}

function cancelEdit() {
  editingId.value = '';
  propertyIds.value = [];
  permissions.value = [];
}

async function disableCaretaker(person) {
  if (!window.confirm(`Disable ${person.full_name}'s account? They will lose access immediately.`)) return;
  try {
    await api(`/caretakers/${person.id}`, { method: 'DELETE' });
    notify.success('Caretaker access disabled.');
    await load();
  } catch (e) {
    notify.error(e.message);
  }
}

onMounted(load);
</script>

<template>
  <Modal title="Caretaker access" wide @close="emit('close')">
    <div v-if="error" class="banner error" role="alert">{{ error }}</div>
    <p class="muted">Create a separate login, assign properties, and grant only the sections and actions this caretaker needs.</p>
    <div v-if="loading" class="empty">Loading caretaker access…</div>
    <template v-else>
      <form class="modal-copy" @submit.prevent="createCaretaker">
        <h3>{{ editingId ? 'Update caretaker access' : 'New caretaker' }}</h3>
        <p v-if="editingId" class="muted">Login credentials stay unchanged. These changes apply immediately.</p>
        <label v-if="!editingId" class="field">Full name
          <input v-model="fullName" required minlength="2" maxlength="150" autocomplete="name" />
        </label>
        <label v-if="!editingId" class="field">Login email
          <input v-model="email" required type="email" maxlength="255" autocomplete="username" />
        </label>
        <label v-if="!editingId" class="field">Temporary password
          <input v-model="password" required type="password" minlength="8" maxlength="128" autocomplete="new-password" />
          <small class="muted">At least 8 characters. Give it to the caretaker privately.</small>
        </label>

        <h3>Assigned properties</h3>
        <div v-if="!properties.length" class="empty">Add a property before creating a caretaker account.</div>
        <label v-for="property in properties" :key="property.id" class="permission-option">
          <input type="checkbox" :checked="propertyIds.includes(property.id)" @change="propertyIds = toggle(propertyIds, property.id)" />
          <span>{{ property.name }}</span>
        </label>

        <h3>Allowed sections and actions</h3>
        <section v-for="(items, section) in groups" :key="section" class="permission-group">
          <strong>{{ section }}</strong>
          <label v-for="item in items" :key="item.key" class="permission-option">
            <input type="checkbox" :checked="permissions.includes(item.key)" @change="permissions = toggle(permissions, item.key)" />
            <span>{{ item.label }}</span>
          </label>
        </section>
        <footer>
          <button v-if="editingId" type="button" class="btn" @click="cancelEdit">Cancel edit</button>
          <button type="button" class="btn" @click="emit('close')">Close</button>
          <button class="btn primary" :disabled="saving || !properties.length">{{ saving ? 'Saving…' : editingId ? 'Save access' : 'Create caretaker' }}</button>
        </footer>
      </form>

      <section v-if="caretakers.length" class="caretaker-list">
        <h3>Existing caretakers</h3>
        <div v-for="person in caretakers" :key="person.id" class="caretaker-row">
          <div><strong>{{ person.full_name }}</strong><small class="muted">{{ person.email }} · {{ person.properties.map((p) => p.name).join(', ') || 'No properties' }}</small></div>
          <div v-if="person.is_active" class="row-actions">
            <button class="btn sm" @click="editAccess(person)">Edit access</button>
            <button class="btn sm danger" @click="disableCaretaker(person)"><Icon name="trash" :size="14" />Disable</button>
          </div>
          <span v-else class="muted">Disabled</span>
        </div>
      </section>
    </template>
  </Modal>
</template>
