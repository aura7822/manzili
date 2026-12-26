<script setup>
import { logout, session } from '../api.js';
</script>

<template>
  <section class="card empty" role="status">
    <strong>No sections are enabled for this account</strong>
    Ask your landlord or administrator to grant access, or sign out.
    <div style="margin-top: 14px"><button class="btn" @click="logout()">Sign out {{ session.user?.full_name }}</button></div>
  </section>
</template>
