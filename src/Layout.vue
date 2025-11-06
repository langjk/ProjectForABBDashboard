<template>
    <div class="layout-container">
        <!-- Header -->
        <el-header class="layout-header">
            <Header />
        </el-header>

        <!-- Main Layout with Sidebar and Content -->
        <el-container style="justify-content:center">
            <!-- Sidebar -->
            <!-- <el-aside class="layout-sidebar">
            </el-aside> -->

            <!-- Main Content Area -->
            <el-main class="layout-main">
                <slot />
                <!-- Dynamically insert content here -->
            </el-main>
        </el-container>
    </div>
</template>

<script lang="ts" setup>
import Header from "./components/Header.vue";

</script>

<style scoped>
.layout-container {
    display: flex;
    flex-direction: column;
}

.layout-header {
    background-color: var(--primary-color);
    color: white;
    font-size: 18px;
}

.layout-sidebar {
    background-color: var(--light-background-color);
    padding: 20px;
    display: flex;
    flex-direction: column;
    width:300px;
}

.layout-main {
    padding: 20px;
    background-color: var(--background-color);
    flex-grow: 1;
    width:1800px;
    flex:none;
    overflow: hidden;
}

:deep(.el-header){
    --el-header-padding:0px;
}
</style>
