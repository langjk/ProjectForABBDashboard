<template>
    <div>
        <div class="home-container">
            <div style="width: 18%">
                <SideBar />
            </div>
            <div style="width: 80%; display: flex; justify-content: space-between">
                <DataCollection
                    v-for="(robot) in robotsStatus"
                    :robot="robot"
                    @click="changeData(robot.id)"
                />
            </div>
        </div>
        <el-row class="bottom-row">
            <el-col :span="6" style="height: 100%">
                <InfoData @update-robot="handleRobotUpdate" @log-event="handleLogEvent" />
            </el-col>
            <el-col
                :span="6"
                style="display: flex; justify-content: space-evenly; height: 100%"
            >
                <InfoLog :logList="logList" />
            </el-col>
            <el-col
                :span="6"
                style="display: flex; justify-content: space-evenly; height: 100%"
            >
                <BarChart />
            </el-col>
            <el-col :span="6" style="height: 100%">
                <InfoLab :robot-num="showNum" />
            </el-col>
        </el-row>
        <!-- <InfoData :robot-num="showNum" /> -->
        <!-- <el-col :span="1"></el-col>
        <el-col :span="6" style="position: relative">
            <Transition name="slide-left" mode="out-in">
                <div :key="robotsData[4].id" style="height: 100%; z-index: 1">
                    <DataRight :robot="robotsData[4]" />
                </div>
            </Transition>
        </el-col> -->
    </div>
</template>
<script lang="ts" setup>
import { ref } from "vue";
import DataCollection from "../components/DataCollection.vue";
import SideBar from "../components/SideBar.vue";
import InfoData from "../components/InfoData.vue";
import InfoLab from "../components/InfoLab.vue";
import InfoLog from "../components/InfoLog.vue";
import BarChart from "../components/BarChart.vue";
import "@/assets/transition.css";

const showNum = ref<number>(1);

const changeData = (robotNum: number) => {
    showNum.value = robotNum;
};

interface RobotData {
    id: number;
    name: string;
    ip: string;
    username: string;
    password: string;
    controllerState: string;
    rapidState: string;
    connected: boolean;
}

interface LogEntry {
    robotId: number;
    timestamp: string;
    message: string;
}

// 用于显示的机器人状态集合
const robotsStatus = ref<RobotData[]>([
    {
        id: 1,
        name: "机械臂 1",
        ip: "127.0.0.1:5000",
        username: "123",
        password: "445",
        controllerState: "",
        rapidState: "",
        connected: false,
    },
    {
        id: 2,
        name: "机械臂 2",
        ip: "",
        username: "",
        password: "",
        controllerState: "",
        rapidState: "",
        connected: false,
    },
    {
        id: 3,
        name: "机械臂 3",
        ip: "",
        username: "",
        password: "",
        controllerState: "",
        rapidState: "",
        connected: false,
    },
    {
        id: 4,
        name: "机械臂 4",
        ip: "",
        username: "",
        password: "",
        controllerState: "",
        rapidState: "",
        connected: false,
    },
    {
        id: 5,
        name: "机械臂 5",
        ip: "",
        username: "",
        password: "",
        controllerState: "",
        rapidState: "",
        connected: false,
    },
]);

// 用于记录日志
const logList = ref<LogEntry[]>([{robotId:0,timestamp:'2025/5',message:'这里将显示连接情况'}]);

// 接收每个机器人状态更新
function handleRobotUpdate(robot: RobotData) {
    const index = robotsStatus.value.findIndex((r) => r.id === robot.id);
    if (index !== -1) {
        robotsStatus.value[index] = { ...robot };
    } else {
        robotsStatus.value.push({ ...robot });
    }
}

// 接收日志事件
function handleLogEvent(payload: { robotId: number; message: string }) {
    logList.value.unshift({
        robotId: payload.robotId,
        timestamp: new Date().toLocaleString(),
        message: payload.message,
    });

    // 限制最大日志数量（例如 100 条）
    if (logList.value.length > 100) {
        logList.value.pop();
    }
}
</script>
<style scoped>
.title-container {
    font-size: 40px;
    font-weight: bold;
    width: 100%;
}
.home-container {
    height: 400px;
    margin: 0 0 30px 0;
    display: flex;
    justify-content: space-between;
}
.container {
    height: 300px;
    width: 300px;
    background-color: red;
}
.transition-container {
    width: 230px;
}
.bottom-row {
    flex: 1;
    justify-content: space-between;
    height: 400px;
}
</style>
