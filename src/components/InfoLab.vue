<template>
    <el-card class="info-container">
        <el-skeleton style="--el-skeleton-circle-size: 100px">
            <template #template>
                <el-skeleton-item variant="circle" />
            </template>
        </el-skeleton>
        <template #header> 实验室资质 </template>
        <el-skeleton />
        <br />
    </el-card>
</template>

<script lang="ts" setup>
// 定义传入的 props 类型
defineProps<{
    robotNum: number; // 机器人编号
}>();
</script>

<style scoped>
.info-container {
    height: 100%;
}
:deep(.el-card__header) {
    font-size: 26px;
    text-align: left;
    font-weight: bold;
}
.el-descriptions {
    margin-bottom: 20px;
}
.sub-title {
    text-align: left;
    font-weight: bold;
    font-size: 18px;
    margin: 20px 0;
}
:deep(.el-descriptions__title) {
    text-align: left;
    font-weight: bold;
    font-size: 18px;
}
:deep(.el-statistic__head) {
    font-size: 14px;
}
</style>
