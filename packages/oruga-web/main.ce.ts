import { defineCustomElement } from 'vue'
import OButton from '../oruga/src/components/button/Button.vue'
import OAutocomplete from '../oruga/src/components/autocomplete/Autocomplete.vue'

customElements.define('o-button', defineCustomElement(OButton))
//customElements.define('o-autocomplete', defineCustomElement(OAutocomplete))
//
// import { defineCustomElement } from 'vue'
// import * as components from '../oruga/src/components'
//
// Object.entries(components).forEach(([key, component]) => {
//     console.log(key)
//     if(key.toLowerCase() != "autocomplete")
//     {
//         const tag = `o-${key.toLowerCase()}`
//         const CustomElement = defineCustomElement(component)
//         customElements.define(tag, CustomElement)
//     }
// })
