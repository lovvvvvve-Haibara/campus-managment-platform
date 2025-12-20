<template>
  <div class="section-card">
    <div class="flex-between">
      <div>
        <p class="eyebrow">数据可视化</p>
        <h3>参与趋势与热度排行</h3>
      </div>
      <el-tag type="success" effect="dark">实时刷新</el-tag>
    </div>
    <div class="chart-grid">
      <div ref="pieRef" class="chart"></div>
      <div ref="barRef" class="chart"></div>
    </div>
  </div>
</template>

<script setup>
import { onBeforeUnmount, onMounted, watch, ref } from 'vue';
import * as echarts from 'echarts';
import { useActivityStore } from '../stores/activityStore';

const pieRef = ref();
const barRef = ref();
let pieChart;
let barChart;

const store = useActivityStore();

const render = () => {
  const { categories, hotActivities } = store.popularityStats.value;

  if (pieRef.value) {
    pieChart = pieChart || echarts.init(pieRef.value);
    pieChart.setOption({
      tooltip: { trigger: 'item' },
      series: [
        {
          type: 'pie',
          radius: ['30%', '65%'],
          label: { formatter: '{b}\n{d}%' },
          data: categories,
        },
      ],
    });
  }

  if (barRef.value) {
    barChart = barChart || echarts.init(barRef.value);
    barChart.setOption({
      tooltip: { trigger: 'axis' },
      xAxis: { type: 'category', data: hotActivities.map((i) => i.title) },
      yAxis: { type: 'value' },
      grid: { left: 40, right: 10, bottom: 40, top: 30 },
      series: [
        {
          type: 'bar',
          data: hotActivities.map((i) => i.likes + i.registered),
          itemStyle: { color: '#5b8def' },
        },
      ],
    });
  }
};

onMounted(() => {
  render();
  window.addEventListener('resize', handleResize);
});

onBeforeUnmount(() => {
  window.removeEventListener('resize', handleResize);
  pieChart?.dispose();
  barChart?.dispose();
});

const handleResize = () => {
  pieChart?.resize();
  barChart?.resize();
};

watch(
  () => store.state.activities,
  () => render(),
  { deep: true }
);
</script>

<style scoped>
.chart-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 16px;
  margin-top: 16px;
}

.chart {
  height: 260px;
}

.eyebrow {
  color: #6b7280;
  margin: 0;
  font-size: 13px;
}
</style>
