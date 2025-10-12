# \<vellum-sidebar> [![Test](https://github.com/grislyeye/vellum-sidebar/actions/workflows/test.yml/badge.svg)](https://github.com/grislyeye/vellum-sidebar/actions/workflows/test.yml)

A custom element for a floating sidebar.

**[Demo](https://grislyeye.github.io/vellum-sidebar/)** |
**[Developer Guide](CONTRIBUTING.md)**

Features include:

- Toggleable side panel
- Stow side panel on mobile devices

## Usage

Include the `<script>` in your markup:

```html
<script
  type="module"
  src="https://www.unpkg.com/vellum-sidebar@0.0.1/vellum-vellum-sidebar.js"></script>
```

Or, if you host the script as part of your project (recommended):

```html
<script type="module">
  import 'vellum-sidebar/vellum-sidebar.js'
</script>
```

Example:

```html
<vellum-sidebar>
  <nav slot="sidebar"></nav>
</vellum-sidebar>
```

Works best with smooth scrolling enabled:

```css
html {
  scroll-behavior: smooth;
}
```

### Styling

`<vellum-sidebar>` exposes CSS custom properties and shadow parts that can be
used to style the side bar.

Supports the following CSS variables:

| Variable          | Description           | Default |
| ----------------- | --------------------- | ------- |
| `--sidebar-width` | Width of the sidebar. | `300px` |

Supports the following
[shadow parts](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_shadow_parts):

| Part      | Description                                                                                              |
| --------- | -------------------------------------------------------------------------------------------------------- |
| `sidebar` | The sidebar pane container. Can be used to set padding, style the sidebar divider (`border-right`), etc. |

For example:

```css
vellum-sidebar {
  --sidebar-width: 250px;
}

vellum-sidebar::part(sidebar) {
  border-right: dashed red;
  padding-left: 10px;
  padding-right: 10px;
}
```
