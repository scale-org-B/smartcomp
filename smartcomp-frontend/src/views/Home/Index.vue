<template>
  <div>
    <!-- 欢迎区 -->
    <el-card shadow="never" class="mb-8px">
      <el-row :gutter="16" justify="space-between">
        <el-col :xl="12" :lg="12" :md="12" :sm="24" :xs="24">
          <div class="flex items-center">
            <el-avatar :src="avatar" :size="70" class="mr-16px">
              <img src="@/assets/imgs/avatar.gif" alt="" />
            </el-avatar>
            <div>
              <div class="text-20px font-700">
                {{ t('workplace.welcome') }}，{{ username }}
              </div>
              <div class="mt-8px text-14px text-gray-500">
                智竞云平台 · 高校学科竞赛综合管理系统
              </div>
            </div>
          </div>
        </el-col>
        <el-col :xl="12" :lg="12" :md="12" :sm="24" :xs="24">
          <div class="h-70px flex items-center justify-end lt-sm:mt-10px">
            <div class="px-12px text-right">
              <div class="mb-12px text-13px text-gray-400">竞赛总数</div>
              <CountTo class="text-22px font-700" :start-val="0" :end-val="totalSate.totalCompetition" :duration="2000" style="color: #1a73e8" />
            </div>
            <el-divider direction="vertical" />
            <div class="px-12px text-right">
              <div class="mb-12px text-13px text-gray-400">进行中</div>
              <CountTo class="text-22px font-700" :start-val="0" :end-val="totalSate.activeCompetition" :duration="2000" style="color: #10b981" />
            </div>
            <el-divider direction="vertical" />
            <div class="px-12px text-right">
              <div class="mb-12px text-13px text-gray-400">参赛团队</div>
              <CountTo class="text-22px font-700" :start-val="0" :end-val="totalSate.teamCount" :duration="2000" style="color: #f59e0b" />
            </div>
            <el-divider direction="vertical" border-style="dashed" />
            <div class="px-12px text-right">
              <div class="mb-12px text-13px text-gray-400">待评审</div>
              <CountTo class="text-22px font-700" :start-val="0" :end-val="totalSate.pendingReview" :duration="2000" style="color: #ef4444" />
            </div>
          </div>
        </el-col>
      </el-row>
    </el-card>

    <!-- 统计卡片 -->
    <el-row :gutter="8" class="mb-8px">
      <el-col v-for="(card, idx) in statCards" :key="idx" :xl="6" :lg="6" :md="12" :sm="12" :xs="24" class="mb-8px">
        <el-card shadow="hover" class="stat-card cursor-pointer" :body-style="{ padding: '20px' }">
          <div class="flex items-center justify-between">
            <div>
              <div class="text-13px text-gray-400 mb-8px">{{ card.title }}</div>
              <div class="text-28px font-700" :style="{ color: card.color }">{{ card.value }}</div>
              <div class="text-12px text-gray-400 mt-4px">{{ card.subtitle }}</div>
            </div>
            <div class="w-48px h-48px rounded-12px flex items-center justify-center" :style="{ backgroundColor: card.bgColor }">
              <Icon :icon="card.icon" :size="24" :style="{ color: card.color }" />
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>

    <!-- 竞赛动态 + 快捷操作 -->
    <el-row :gutter="8">
      <el-col :xl="16" :lg="16" :md="24" :sm="24" :xs="24" class="mb-8px">
        <!-- 进行中的竞赛 -->
        <el-card shadow="never" class="mb-8px">
          <template #header>
            <div class="flex justify-between items-center">
              <span class="font-600">🏆 进行中的竞赛</span>
              <el-link type="primary" :underline="false">查看更多</el-link>
            </div>
          </template>
          <el-row :gutter="8">
            <el-col v-for="(comp, idx) in competitions" :key="idx" :xl="8" :lg="8" :md="12" :sm="24" :xs="24" class="mb-8px">
              <el-card shadow="hover" class="comp-card cursor-pointer" body-class="flex flex-col h-full">
                <div class="flex items-center mb-8px">
                  <Icon :icon="comp.icon" :size="28" :style="{ color: comp.color }" class="mr-8px flex-none" />
                  <span class="text-15px font-600 line-clamp-1" :title="comp.name">{{ comp.name }}</span>
                </div>
                <div class="text-12px text-gray-400 mb-4px">
                  <span>{{ comp.type }}</span>
                  <el-divider direction="vertical" />
                  <span>{{ comp.level }}</span>
                </div>
                <div class="text-12px text-gray-400 mb-8px">
                  报名截止：{{ formatTime(comp.deadline, 'yyyy-MM-dd') }}
                </div>
                <el-progress :percentage="comp.progress" :stroke-width="6" :color="comp.color" />
                <div class="flex justify-between mt-4px text-11px text-gray-400">
                  <span>已报名 {{ comp.enrolled }} 队</span>
                  <span>{{ comp.progress }}%</span>
                </div>
              </el-card>
            </el-col>
          </el-row>
        </el-card>

        <!-- 图表区 -->
        <el-card shadow="never">
          <el-row :gutter="16">
            <el-col :xl="12" :lg="12" :md="24" :sm="24" :xs="24">
              <div class="text-15px font-600 mb-12px">📊 月度竞赛分布</div>
              <Echart :options="barOptionsData" :height="260" />
            </el-col>
            <el-col :xl="12" :lg="12" :md="24" :sm="24" :xs="24">
              <div class="text-15px font-600 mb-12px">📈 参赛团队来源</div>
              <Echart :options="pieOptionsData" :height="260" />
            </el-col>
          </el-row>
        </el-card>
      </el-col>

      <el-col :xl="8" :lg="8" :md="24" :sm="24" :xs="24" class="mb-8px">
        <!-- 快捷操作 -->
        <el-card shadow="never" class="mb-8px">
          <template #header>
            <span class="font-600">⚡ 快捷操作</span>
          </template>
          <el-row :gutter="8">
            <el-col v-for="item in shortcuts" :key="item.name" :span="8" class="mb-12px">
              <div class="flex flex-col items-center cursor-pointer py-8px hover:bg-gray-50 rounded-8px transition" @click="handleShortcut(item.url)">
                <Icon :icon="item.icon" :size="22" :style="{ color: item.color }" class="mb-4px" />
                <span class="text-12px text-gray-600">{{ item.name }}</span>
              </div>
            </el-col>
          </el-row>
        </el-card>

        <!-- 最新公告 -->
        <el-card shadow="never">
          <template #header>
            <div class="flex justify-between items-center">
              <span class="font-600">📢 最新公告</span>
              <el-link type="primary" :underline="false">全部</el-link>
            </div>
          </template>
          <div v-for="(item, idx) in notices" :key="idx">
            <div class="flex items-start py-8px">
              <el-tag :type="item.tagType" size="small" class="mr-8px mt-2px flex-none">{{ item.tag }}</el-tag>
              <div class="min-w-0">
                <div class="text-13px line-clamp-2 cursor-pointer hover:text-blue-500 transition" :title="item.title">{{ item.title }}</div>
                <div class="text-11px text-gray-400 mt-4px">{{ formatTime(item.date, 'yyyy-MM-dd') }}</div>
              </div>
            </div>
            <el-divider v-if="idx < notices.length - 1" class="!my-4px" />
          </div>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script lang="ts" setup>
import { set } from 'lodash-es'
import { EChartsOption } from 'echarts'
import { formatTime } from '@/utils'
import { useUserStore } from '@/store/modules/user'
import { pieOptions, barOptions } from './echarts-data'
import { useRouter } from 'vue-router'

defineOptions({ name: 'Index' })

const { t } = useI18n()
const router = useRouter()
const userStore = useUserStore()
const loading = ref(true)
const avatar = userStore.getUser.avatar
const username = userStore.getUser.nickname

const pieOptionsData = reactive<EChartsOption>(pieOptions) as EChartsOption
const barOptionsData = reactive<EChartsOption>(barOptions) as EChartsOption

// 统计数据
interface TotalState {
  totalCompetition: number
  activeCompetition: number
  teamCount: number
  pendingReview: number
}

let totalSate = reactive<TotalState>({
  totalCompetition: 0,
  activeCompetition: 0,
  teamCount: 0,
  pendingReview: 0
})

const getCount = async () => {
  Object.assign(totalSate, {
    totalCompetition: 56,
    activeCompetition: 12,
    teamCount: 384,
    pendingReview: 47
  })
}

// 统计卡片
interface StatCard {
  title: string
  value: string
  subtitle: string
  icon: string
  color: string
  bgColor: string
}

const statCards = ref<StatCard[]>([
  { title: '累计参赛人数', value: '2,486', subtitle: '较上月 +12%', icon: 'ion:people-outline', color: '#1a73e8', bgColor: 'rgba(26,115,232,0.1)' },
  { title: '累计获奖作品', value: '386', subtitle: '获奖率 15.5%', icon: 'ion:trophy-outline', color: '#f59e0b', bgColor: 'rgba(245,158,11,0.1)' },
  { title: '指导教师数', value: '128', subtitle: '覆盖 35 个院系', icon: 'ion:school-outline', color: '#7c3aed', bgColor: 'rgba(124,58,237,0.1)' },
  { title: '评委专家', value: '64', subtitle: '校内外专家库', icon: 'ion:ribbon-outline', color: '#10b981', bgColor: 'rgba(16,185,129,0.1)' }
])

// 进行中的竞赛
interface Competition {
  name: string
  icon: string
  color: string
  type: string
  level: string
  deadline: Date
  progress: number
  enrolled: number
}

const competitions = ref<Competition[]>([
  { name: '2026年全国大学生创新创业大赛', icon: 'ion:bulb-outline', color: '#1a73e8', type: '创新创业', level: '国家级', deadline: new Date('2026-09-15'), progress: 68, enrolled: 102 },
  { name: '第十届程序设计竞赛', icon: 'ion:code-slash-outline', color: '#7c3aed', type: '编程算法', level: '省级', deadline: new Date('2026-08-20'), progress: 45, enrolled: 78 },
  { name: '数学建模挑战赛', icon: 'ion:calculator-outline', color: '#f59e0b', type: '数学建模', level: '国家级', deadline: new Date('2026-07-30'), progress: 82, enrolled: 56 },
  { name: '大学生电子设计大赛', icon: 'ion:hardware-chip-outline', color: '#10b981', type: '电子设计', level: '省级', deadline: new Date('2026-10-01'), progress: 30, enrolled: 45 },
  { name: '英语演讲比赛', icon: 'ion:megaphone-outline', color: '#ef4444', type: '外语演讲', level: '校级', deadline: new Date('2026-08-05'), progress: 55, enrolled: 33 },
  { name: '人工智能创新赛', icon: 'ion:rocket-outline', color: '#6366f1', type: 'AI创新', level: '省级', deadline: new Date('2026-09-30'), progress: 25, enrolled: 28 }
])

// 快捷操作
interface Shortcut {
  name: string
  icon: string
  url: string
  color: string
}

const shortcuts = ref<Shortcut[]>([
  { name: '发布竞赛', icon: 'ion:add-circle-outline', url: '/system/notice', color: '#1a73e8' },
  { name: '参赛报名', icon: 'ion:create-outline', url: '/', color: '#10b981' },
  { name: '作品管理', icon: 'ion:folder-open-outline', url: '/infra/file', color: '#f59e0b' },
  { name: '评委评审', icon: 'ion:star-outline', url: '/', color: '#7c3aed' },
  { name: '成绩排名', icon: 'ion:podium-outline', url: '/', color: '#ef4444' },
  { name: '用户管理', icon: 'ion:people-circle-outline', url: '/system/user', color: '#6366f1' },
  { name: '角色权限', icon: 'ion:shield-checkmark-outline', url: '/system/role', color: '#0ea5e9' },
  { name: '数据统计', icon: 'ion:stats-chart-outline', url: '/', color: '#ec4899' },
  { name: '系统配置', icon: 'ion:settings-outline', url: '/infra/config', color: '#64748b' }
])

// 通知公告
interface NoticeItem {
  title: string
  tag: string
  tagType: 'primary' | 'success' | 'warning' | 'danger' | 'info'
  date: Date
}

const notices = ref<NoticeItem[]>([
  { title: '关于举办2026年"智竞杯"大学生创新创业大赛的通知，请各院系积极组织报名', tag: '竞赛通知', tagType: 'primary', date: new Date('2026-06-28') },
  { title: '第十届程序设计竞赛初赛将于7月10日在计算机学院机房举行，请参赛选手做好准备', tag: '赛程提醒', tagType: 'warning', date: new Date('2026-06-25') },
  { title: '数学建模竞赛论文提交通道已开放，截止日期为8月15日，请按时提交', tag: '重要提醒', tagType: 'danger', date: new Date('2026-06-22') },
  { title: '2026年春季学期竞赛获奖名单已公示，可在成绩排名模块查看详情', tag: '结果公示', tagType: 'success', date: new Date('2026-06-20') },
  { title: '新增评委专家6名，来自清华大学、北京大学等高校，专家库已更新', tag: '系统公告', tagType: 'info', date: new Date('2026-06-18') },
  { title: '电子设计大赛器材领取通知：请各参赛队于7月5日前到工程训练中心领取', tag: '物资通知', tagType: 'warning', date: new Date('2026-06-15') }
])

// 用户来源图表
const getUserAccessSource = async () => {
  const data = [
    { value: 520, name: '计算机学院' },
    { value: 380, name: '电子信息学院' },
    { value: 290, name: '机械工程学院' },
    { value: 215, name: '数学学院' },
    { value: 186, name: '经济管理学院' }
  ]
  set(pieOptionsData, 'legend.data', data.map((v) => v.name))
  pieOptionsData!.series![0].data = data.map((v) => ({ name: v.name, value: v.value }))
}

// 月度竞赛图表
const getMonthlyStats = async () => {
  const data = [
    { value: 8, name: '1月' },
    { value: 5, name: '2月' },
    { value: 12, name: '3月' },
    { value: 15, name: '4月' },
    { value: 10, name: '5月' },
    { value: 18, name: '6月' },
    { value: 14, name: '7月' }
  ]
  set(barOptionsData, 'xAxis.data', data.map((v) => v.name))
  set(barOptionsData, 'series', [{ name: '竞赛数量', data: data.map((v) => v.value), type: 'bar' }])
}

const handleShortcut = (url: string) => {
  if (url !== '/') {
    router.push(url)
  }
}

const getAllApi = async () => {
  await Promise.all([getCount(), getUserAccessSource(), getMonthlyStats()])
  loading.value = false
}

getAllApi()
</script>

<style scoped>
.stat-card {
  border-radius: 12px;
  transition: all 0.3s ease;
}
.stat-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
}
.comp-card {
  border-radius: 10px;
  transition: all 0.3s ease;
}
.comp-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);
}
</style>
