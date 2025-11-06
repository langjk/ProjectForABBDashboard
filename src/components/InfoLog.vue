<template>
    <el-card style="width:90%">
        <template #header>通讯日志</template>
        <el-scrollbar class="scrollbar">
            <el-timeline>
                <el-timeline-item
                    v-for="(log, index) in logList"
                    :key="index"
                    :timestamp="log.timestamp"
                >
                    机械臂 {{ log.robotId }}：{{ log.message }}
                </el-timeline-item>
            </el-timeline>
        </el-scrollbar>
    </el-card>
</template>

<script lang="ts" setup>
interface LogEntry {
    robotId: number;
    timestamp: string;
    message: string;
}

// 定义传入的 props 类型
defineProps<{
    logList: LogEntry[];
}>();
</script>

<style scoped>
.info-container {
    height: 100%;
    width: 90%;
    overflow-y: scroll;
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
:deep(.el-timeline){
    padding:0
}
:deep(.el-card){
    
    width:90% !important;
}
.scrollbar{
    height:280px;
}
</style>
