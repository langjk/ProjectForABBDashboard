<template>
    <div class="data-collection">
        <el-card class="data-card" shadow="always">
            <div slot="header" class="card-header">
                <span>系统信息</span>
            </div>

            <el-divider />

            <el-progress type="dashboard" :percentage="30" :width="90">
                <template #default="{ percentage }">
                    <span class="percentage-value">{{ percentage }}%</span>
                    <span class="percentage-label">系统运行状况</span>
                </template>
            </el-progress>

            <el-menu
                default-active="1"
                class="side-menu"
                background-color="#ffffff"
                text-color="#303133"
                active-text-color="#409EFF"
                :collapse="false"
                router
            >
                <el-sub-menu index="1">
                    <template #title>
                        <el-icon><Setting /></el-icon>
                        <span>系统设置</span>
                    </template>
                    <el-menu-item index="/settings/general">通用设置</el-menu-item>
                    <el-menu-item index="/settings/network">网络设置</el-menu-item>
                    <el-menu-item index="/settings/security">安全设置</el-menu-item>
                </el-sub-menu>

                <el-sub-menu index="2">
                    <template #title>
                        <el-icon><Cpu /></el-icon>
                        <span>设备管理</span>
                    </template>
                    <el-menu-item index="/devices/list">设备列表</el-menu-item>
                    <el-menu-item index="/devices/status">设备连接状态</el-menu-item>
                </el-sub-menu>
            </el-menu>
        </el-card>
    </div>
</template>

<script lang="ts" setup></script>

<style scoped>
.image {
    width: 100%;
}
.sub-title {
    font-size: 20px;
    font-weight: bold;
}

.data-collection {
    height: 100%;
    width: 100%;
    cursor: pointer;
}

.data-card {
    background-color: var(--light-background-color);
    border-radius: 8px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    display: flex;
    flex-direction: column;
    align-items: center;
    height: 100%;
    background-color: white;
}

.card-header {
    font-size: 24px;
    font-weight: bold;
    color: var(--primary-color);
}

:deep(.el-card__body) {
    width: 90%;
    flex-direction: row;
    display: inline;
    background-color: white;
}

.card-header {
    font-size: 24px;
    font-weight: bold;
    color: var(--primary-color);
}

:deep(.el-progress-circle) {
    height: 186px !important;
    width: 186px !important;
}

.percentage-value {
    display: block;
    margin-top: 10px;
    font-size: 28px;
}

.percentage-label {
    display: block;
    margin-top: 10px;
    font-size: 16px;
}

.side-menu {
    width: 100%;
}
</style>
