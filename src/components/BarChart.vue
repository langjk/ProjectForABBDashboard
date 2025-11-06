<template>
    <el-card class="info-container">
        <template #header> 数据展示 </template>
        <div ref="chartRef" class="chart"></div>
    </el-card>
</template>

<script lang="ts" setup>
import * as echarts from "echarts";
import { onMounted, onBeforeUnmount, ref } from "vue";

// 创建 ref 用于绑定图表容器
const chartRef = ref<HTMLElement | null>(null);

// 生成随机整数数组
function generateRandomData(count: number, min: number, max: number): number[] {
    return Array.from(
        { length: count },
        () => Math.floor(Math.random() * (max - min + 1)) + min
    );
}

let chartInstance: echarts.ECharts | null = null;

// 生成随机数据函数略...

const resizeChart = () => {
    if (chartInstance) {
        chartInstance.resize();
    }
};

onMounted(() => {
    if (chartRef.value) {
        chartInstance = echarts.init(chartRef.value);
        const months = ["一月", "三月", "五月", "七月", "九月", "十月"];
        const data = generateRandomData(months.length, 1000, 5000);

        chartInstance.setOption({
            title: {
                text: "检定数量",
                left: "center",
                textStyle: { color: "#333333", fontSize: 16 },
            },
            tooltip: {},
            xAxis: {
                type: "category",
                data: months,
                axisLabel: { color: "#ffffff" },
            },
            yAxis: {
                type: "value",
                axisLabel: { color: "#ffffff" },
                name: "件",
                nameTextStyle: { color: "#ffffff" },
            },
            series: [
                {
                    name: "检定数量",
                    type: "bar",
                    data,
                    itemStyle: { color: "#4FC3F7" },
                },
                {
                    name: "趋势线",
                    type: "line",
                    data,
                    lineStyle: { color: "#81C784" },
                },
            ],
            backgroundColor: "#ffffff",
        });

        window.addEventListener("resize", resizeChart);
    }
});

onBeforeUnmount(() => {
    window.removeEventListener("resize", resizeChart);
    if (chartInstance) {
        chartInstance.dispose();
    }
});
</script>

<style scoped>
.info-container {
    height: 100%;
    width: 90%;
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
.chart {
    width: 100%;
    height: 18vw;
}
</style>
