<script setup lang="ts">
import SchemaRenderer from "@opentiny/tiny-schema-renderer";

const schema = shallowRef({});
fetch('/app-center/v1/api/apps/schema/1').then(res=>res.json()).then(res=>{
  schema.value = res.data.componentsTree[0]
})

import { defineEntry } from '@opentiny/tiny-engine-meta-register'
import 'virtual:svg-icons-register'

async function startApp() {
  const registry = await import('@/registry')
  const { initHook, HOOK_NAME, META_SERVICE, initPreview } = await import('@opentiny/tiny-engine')

  const beforeAppCreate = () => {
    initHook(HOOK_NAME.useEnv, import.meta.env)
  }

  defineEntry(registry)

  initPreview({
    selector: '#preview',
    registry,
    lifeCycles: {
      beforeAppCreate
    }
  })
}

onMounted(startApp)
</script>

<template>
  <div id="preview"></div>
</template>
<!-- <SchemaRenderer ref="rendererRef" :schema="schema"></SchemaRenderer> -->
