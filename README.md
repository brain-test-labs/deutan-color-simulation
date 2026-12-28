# Deutan color simulation in 20 lines of JavaScript

![An error badge and a success badge at four levels, from typical vision to strong deutan](deutan-levels.png)

A tiny function that previews a color at three levels of deutan vision. No dependencies.

```js
const { deutan } = require("./deutan.js");

deutan([229, 57, 53], "strong"); // [152, 137, 46], the error red turns olive
```

| Level | Severity | Error red `#e53935` | Success green `#43a047` |
|---|---|---|---|
| Mild | 0.3 | `#c36630` | `#77964a` |
| Moderate | 0.6 | `#ac7a2e` | `#8a904c` |
| Strong | 1.0 | `#98892e` | `#978a4e` |

The severity values are our own mapping. For what a [mild deutan](https://braintestlabs.com/blog/deutan-color-blindness/) result feels like in daily life, see the guide.

## Good to know

- Input and output are sRGB values from 0 to 255. The function converts to linear light and back, which the matrices need.
- A simulation is an average. Real vision varies from person to person, and this is not a medical tool.
- Do not rely on color alone: add a label, an icon or a pattern.

Matrices: Machado, Oliveira and Fernandes, 2009.
