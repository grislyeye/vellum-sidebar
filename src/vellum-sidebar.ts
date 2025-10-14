import { LitElement, html, unsafeCSS } from 'lit'
import { customElement } from 'lit/decorators.js'
import { unsafeSVG } from 'lit/directives/unsafe-svg.js'
import { LionDrawer } from '@lion/ui/drawer.js'

import styles from './vellum-sidebar.css'
import toggleIcon from './hamburger-circle.svg'

import '@lion/ui/define/lion-drawer.js'

@customElement('vellum-sidebar')
export class VellumSidebar extends LitElement {
  static override styles = unsafeCSS(styles)

  private get drawer(): LionDrawer | null {
    return this.renderRoot.querySelector('#drawer')
  }

  get toggle(): HTMLElement | null {
    return this.renderRoot.querySelector('#toggle')
  }

  override connectedCallback() {
    super.connectedCallback()
    this.enableSidebarVisibility()
  }

  override firstUpdated(): void {
    this.checkSidebarVisibility()
  }

  override render() {
    return html`
      <lion-drawer
        id="drawer"
        @click="${() => this.checkSidebarVisibility()}"
        opened
        hide>
        <div slot="content">
          <nav id="sidebar" class="scrollable" part="sidebar">
            <slot name="sidebar"></slot>
          </nav>
        </div>
      </lion-drawer>

      <div id="main">
        <div id="toggle" class="hidden" @click="${() => this.toggleSidebar()}">
          ${unsafeSVG(toggleIcon)}
        </div>
        <div id="content" @click="${() => this.checkSidebarVisibility()}">
          <slot></slot>
        </div>
      </div>
    `
  }

  enableSidebarVisibility() {
    const sidebarVisibility = this.checkSidebarVisibility.bind(this)
    window.addEventListener('resize', sidebarVisibility)
  }

  toggleSidebar() {
    if (this.drawer) this.drawer.toggle()
  }

  hideToggle() {
    if (this.toggle) {
      this.toggle.classList.remove('show')
      this.toggle.classList.add('hide')
    }
  }

  showToggle() {
    if (this.toggle) {
      this.toggle.classList.remove('hide')
      this.toggle.classList.add('show')
      this.toggle.style.visibility = 'visible'
    }
  }

  private checkSidebarVisibility() {
    if (window.innerWidth < 700) this.showToggle()

    if (window.innerWidth < 700 && this.drawer && this.drawer.opened) {
      this.toggleSidebar()
    }

    if (window.innerWidth >= 700) this.hideToggle()

    if (window.innerWidth >= 700 && this.drawer && !this.drawer.opened) {
      this.toggleSidebar()
    }
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'vellum-sidebar': VellumSidebar
  }
}
