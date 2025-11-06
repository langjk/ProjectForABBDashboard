<template>
    <el-card class="info-container">
        <template #header>设置面板</template>
        <el-row :gutter="20">
            <el-col :span="12" v-for="robot in robotsData" :key="robot.id">
                <el-card>
                    <template #header>
                        {{ robot.name }}
                    </template>

                    <el-form label-position="top" :model="robot">
                        <el-form-item label="控制器 IP">
                            <el-input v-model="robot.ip" placeholder="如 192.168.0.101" />
                        </el-form-item>
                        <el-form-item label="用户名">
                            <el-input
                                v-model="robot.username"
                                placeholder="Default User"
                            />
                        </el-form-item>
                        <el-form-item label="密码">
                            <el-input
                                v-model="robot.password"
                                placeholder="robotics"
                                show-password
                            />
                        </el-form-item>
                        <el-button type="primary" @click="connectRobot(robot)"
                            >连接</el-button
                        >
                    </el-form>

                    <el-descriptions :column="1" border v-if="robot.connected">
                        <el-descriptions-item label="控制器状态">
                            <el-tag :type="getStatusTagType(robot.controllerState)">
                                {{ robot.controllerState }}
                            </el-tag>
                        </el-descriptions-item>
                        <el-descriptions-item label="RAPID 状态">
                            <el-tag :type="getStatusTagType(robot.rapidState)">
                                {{ robot.rapidState }}
                            </el-tag>
                        </el-descriptions-item>
                    </el-descriptions>
                </el-card>
            </el-col>
        </el-row>
    </el-card>
</template>

<script lang="ts" setup>
import { ref, defineEmits } from "vue";
import axios from "axios";

interface RobotData {
    id: number;
    name: string;
    ip: string;
    username: string;
    password: string;
    controllerState: string;
    rapidState: string;
    connected: boolean;
    ws?: WebSocket;
}

const emit = defineEmits<{
    (e: "update-robot", robot: RobotData): void;
    (e: "log-event", payload: { robotId: number; message: string }): void;
}>();

const robotsData = ref<RobotData[]>(
    [...Array(5)].map((_, i) => ({
        id: i + 1,
        name: `机械臂 ${i + 1}`,
        ip: "127.0.0.1:5000",
        username: "1",
        password: "1",
        controllerState: "",
        rapidState: "",
        connected: false,
    }))
);

function getStatusTagType(status: string): string {
    switch (status.toLowerCase()) {
        case "running":
        case "motors_on":
            return "success";
        case "stopped":
        case "motors_off":
            return "danger";
        case "paused":
            return "warning";
        default:
            return "info";
    }
}

async function connectRobot(robot: RobotData) {
    try {
        emit("log-event", {
            robotId: robot.id,
            message: `开始订阅请求 => IP: ${robot.ip}, 用户名: ${robot.username}, 密码: ${robot.password}`,
        });

        const res = await axios.post(
            `http://${robot.ip}/subscription`,
            "resources=2&1=/rw/system/state&1-p=1&2=/rw/rapid/execution&2-p=1",
            {
                headers: { "Content-Type": "application/x-www-form-urlencoded" },
                auth: { username: robot.username, password: robot.password },
                withCredentials: true,
            }
        );
        const location = res.headers["location"];
        console.log(res)
        if (!location) throw new Error("订阅失败，未返回 location");

        const ws = new WebSocket(`ws://${robot.ip}${location}`, "robapi2_subscription");
        robot.ws = ws;
        robot.connected = true;

        emit("log-event", {
            robotId: robot.id,
            message: `连接成功，订阅地址: ws://${robot.ip}${location}`,
        });

        ws.onmessage = (event) => {
            emit("log-event", { robotId: robot.id, message: event.data });

            const parser = new DOMParser();
            const xmlDoc = parser.parseFromString(event.data, "application/xml");
            const liElements = xmlDoc.getElementsByTagName("li");
            for (let i = 0; i < liElements.length; i++) {
                const li = liElements[i];
                const resource = li.getAttribute("title") || "";
                const span = li.getElementsByTagName("span")[0];
                const value = span?.textContent || "";

                if (resource.includes("/rw/system/state")) robot.controllerState = value;
                if (resource.includes("/rw/rapid/execution")) robot.rapidState = value;
            }
            emit("update-robot", robot);
        };

        ws.onerror = (error) => {
            emit("log-event", {
                robotId: robot.id,
                message: `WebSocket 错误: ${JSON.stringify(error)}`,
            });
        };

        ws.onclose = () => {
            emit("log-event", {
                robotId: robot.id,
                message: "WebSocket 已关闭",
            });
        };
    } catch (e: any) {
        const errorMsg = `连接 ${robot.name} 失败: ${e.message || e}`;
        console.error(errorMsg);
        emit("log-event", {
            robotId: robot.id,
            message: errorMsg,
        });
    }
}
</script>

<style scoped>
.info-container {
    height: 100%;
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
</style>
