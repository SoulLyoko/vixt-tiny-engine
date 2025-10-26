import { defineVixtModule } from "vixt"

export default defineVixtModule({
  meta: {
    name: 'patch',
  },
  setup() {
    return [
      {
        name: 'path-tiny-engine',
        transform(code) {
          // initPreview support custom selector
          if (code.includes(`({ registry: e, lifeCycles: t = {} })`)) {
            code = code.replace(`({ registry: e, lifeCycles: t = {} })`, `({ selector = "#app", registry: e, lifeCycles: t = {} })`)
            code = code.replace(`s.mount("#app");`, `s.mount(selector);`)
          }
        },
      }
    ]
  }
})
