<div style="display: flex; align-items: center; gap: 0.75rem; margin-right: 0.5rem;">
    <a
        href="{{ url('/') }}"
        target="_blank"
        style="font-size: 0.8rem; font-weight: 500; color: #B8834A; text-decoration: underline;"
    >
        Ver site público
    </a>

    <button
        type="button"
        x-data="{
            isDark: document.documentElement.classList.contains('dark'),
            toggle() {
                this.isDark = !this.isDark;
                const next = this.isDark ? 'dark' : 'light';
                localStorage.setItem('theme', next);
                document.documentElement.classList.toggle('dark', this.isDark);
                window.dispatchEvent(new CustomEvent('theme-changed', { detail: next }));
            }
        }"
        x-on:theme-changed.window="isDark = document.documentElement.classList.contains('dark')"
        x-on:click="toggle()"
        :title="isDark ? 'Mudar para modo claro' : 'Mudar para modo escuro'"
        :aria-label="isDark ? 'Mudar para modo claro' : 'Mudar para modo escuro'"
        style="display: inline-flex; align-items: center; justify-content: center; width: 34px; height: 34px; border-radius: 8px; border: 1px solid rgba(184, 131, 74, 0.35); background: transparent; color: #B8834A; cursor: pointer;"
    >
        <svg x-show="!isDark" xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M21 12.79A9 9 0 1111.21 3a7 7 0 009.79 9.79z" />
        </svg>
        <svg x-show="isDark" x-cloak xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M12 3v2m0 14v2m9-9h-2M5 12H3m15.364 6.364l-1.414-1.414M7.05 7.05L5.636 5.636m12.728 0l-1.414 1.414M7.05 16.95l-1.414 1.414M12 8a4 4 0 100 8 4 4 0 000-8z" />
        </svg>
    </button>
</div>
