<script setup lang="ts">
import { configurators } from '@/configurators'
import 'virtual:svg-icons-register'

async function startApp() {
  const registry = await import('@/registry')
  const { init } = await import('@opentiny/tiny-engine')

  init({
    selector: '#designer',
    // 合并多个注册表
    registry: [registry.default],
    configurators,
    createAppSignal: ['global_service_init_finish']
  })
}

onMounted(startApp)
</script>

<template>
  <div id="designer"></div>
</template>
