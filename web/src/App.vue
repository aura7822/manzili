<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, watch } from 'vue';
import { useRoute } from 'vue-router';
import Icon from './components/Icon.vue';
import Toasts from './components/Toasts.vue';
import { hasPermission, initials, logout, session } from './api.js';
import { startLive, stopLive } from './live.js';
import { nav } from './router.js';
import { getLanguage, localizeTree, setLanguage, t, useLanguage } from './i18n.js';

const route = useRoute();
const bare = computed(() => route.meta.public);

const links = computed(() => [
  ...(hasPermission('dashboard.view') ? [['/', t('controlPanel'), 'dashboard', t('panel')]] : []),
  ...(hasPermission('units.view') ? [['/units', t('units'), 'units', t('units')]] : []),
  ...(hasPermission('tenants.view') ? [['/tenants', t('tenants'), 'tenants', t('tenants')]] : []),
  ...(hasPermission('broadcast.view') ? [['/broadcast', 'Broadcast', 'broadcast', 'Send']] : []),
  ...(hasPermission('archives.view') ? [['/archives', 'Archives', 'archive', 'Archive']] : []),
  ...(hasPermission('logs.view') ? [['/logs', t('logs'), 'logs', t('logs')]] : []),
]);

const currentLang = computed(() => getLanguage());
const language = useLanguage();
const toggleLanguage = () => setLanguage(currentLang.value === 'en' ? 'sw' : 'en');
let localizationObserver;

// One shared live connection for the whole signed-in app (keeps open pages fresh).
const shouldStream = () => hasPermission('dashboard.view') && session.user?.role !== 'caretaker';
watch(() => session.token, (t) => (t && shouldStream() ? startLive() : stopLive()));
watch(language, async () => {
  await nextTick();
  if (typeof document !== 'undefined') localizeTree(document.body);
});
onMounted(() => {
  if (typeof document !== 'undefined') {
    localizeTree(document.body);
    localizationObserver = new MutationObserver((records) => {
      for (const record of records) {
        if (record.type === 'attributes') localizeTree(record.target);
        else if (record.type === 'characterData') localizeTree(record.target);
        else for (const node of record.addedNodes) localizeTree(node);
      }
    });
    localizationObserver.observe(document.body, {
      subtree: true,
      childList: true,
      characterData: true,
      attributes: true,
      attributeFilter: ['aria-label', 'aria-description', 'title', 'placeholder'],
    });
  }
  if (session.token && shouldStream()) startLive();
});
onBeforeUnmount(() => {
  localizationObserver?.disconnect();
  stopLive();
});
</script>

<template>
  <div class="app-root">
    <button v-if="bare" class="public-language-toggle btn sm" :aria-label="currentLang === 'en' ? 'Switch to Swahili' : 'Switch to English'" @click="toggleLanguage">
      {{ currentLang === 'en' ? 'Kiswahili' : 'English' }}
    </button>
    <div v-if="nav.loading" class="progress" />
    <Toasts />

    <router-view v-if="bare" />
    <div v-else class="shell">
      <aside class="rail" aria-label="Main navigation">
        <div class="brand"><span class="brand-mark"><Icon name="home" :size="22" /></span><span class="label">Manzili®</span></div>
        <nav>
          <router-link v-for="[to, label, icon] in links" :key="to" :to="to" exact-active-class="active" :title="label">
            <Icon :name="icon" :size="22" /><span class="label">{{ label }}</span>
          </router-link>
        </nav>
        <div class="rail-foot">
          <div class="avatar" aria-hidden="true">{{ initials(session.user?.full_name) }}</div>
          <div class="who label"><strong>{{ session.user?.full_name }}</strong><small>{{ session.user?.role }}</small></div>
          <button class="btn sm icon-btn label" aria-label="Sign out" title="Sign out" @click="logout()"><Icon name="logout" :size="17" /></button>
        </div>
        <button class="btn sm label" style="margin-top: 10px" @click="toggleLanguage">
          {{ currentLang === 'en' ? 'Swahili' : 'English' }}
        </button>
      </aside>

      <header class="mobile-bar">
        <div class="brand"><span class="brand-mark"><Icon name="home" :size="18" /></span>Manzili Mkononi®</div>
        <div style="display: flex; gap: 8px; align-items: center;">
          <button class="btn sm" @click="toggleLanguage">{{ currentLang === 'en' ? 'SW' : 'EN' }}</button>
          <button class="btn sm icon-btn" aria-label="Sign out" @click="logout()"><Icon name="logout" :size="17" /></button>
        </div>
      </header>

      <main class="main"><router-view /></main>

      <nav class="bottom-nav" aria-label="Main navigation">
        <router-link v-for="[to, label, icon, short] in links" :key="to" :to="to" exact-active-class="active" :aria-label="label">
          <Icon :name="icon" :size="22" />{{ short }}
        </router-link>
      </nav>
    </div>
  </div>
</template>
