<script setup lang="ts">
import SchemaRenderer ,{Mapper,customElements} from "@opentiny/tiny-schema-renderer";
console.log(SchemaRenderer)
console.log(Mapper)
console.log(customElements)

customElements.stores = {}

const schema = shallowRef({});
fetch('/app-center/v1/api/apps/schema/1').then(res => res.json()).then(res => {
  schema.value = res.data.componentsTree[0]
})
</script>

<template>
  <SchemaRenderer ref="rendererRef" :schema="schema"></SchemaRenderer>
</template>
