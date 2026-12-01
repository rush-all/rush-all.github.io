/* 主题切换 + 导航高亮 —— 无依赖 */

(function () {
    'use strict';

    /* ───── 主题切换 ───── */
    var root = document.documentElement;
    var themeBtn = document.getElementById('theme-btn');
    var media = window.matchMedia('(prefers-color-scheme: dark)');

    function syncThemeColor() {
        var meta = document.querySelector('meta[name="theme-color"]');
        if (meta) {
            meta.setAttribute('content', root.dataset.theme === 'dark' ? '#0d1117' : '#ffffff');
        }
    }

    function applyTheme(theme, persist) {
        root.dataset.theme = theme;
        if (persist) {
            try { localStorage.setItem('theme', theme); } catch (e) { /* ignore */ }
        }
        syncThemeColor();
    }

    syncThemeColor();

    if (themeBtn) {
        themeBtn.addEventListener('click', function () {
            applyTheme(root.dataset.theme === 'dark' ? 'light' : 'dark', true);
        });
    }

    // 用户没手动选过时，跟随系统变化
    var onSystemChange = function (e) {
        var saved = null;
        try { saved = localStorage.getItem('theme'); } catch (err) { /* ignore */ }
        if (!saved) applyTheme(e.matches ? 'dark' : 'light', false);
    };

    if (typeof media.addEventListener === 'function') {
        media.addEventListener('change', onSystemChange);
    } else if (typeof media.addListener === 'function') {
        media.addListener(onSystemChange);
    }

    /* ───── 导航滚动高亮 ───── */
    var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav a[href^="#"]'));
    var sections = navLinks
        .map(function (link) {
            return document.querySelector(link.getAttribute('href'));
        })
        .filter(Boolean);

    if (!sections.length || !('IntersectionObserver' in window)) return;

    function setActive(id) {
        navLinks.forEach(function (link) {
            link.classList.toggle('is-active', link.getAttribute('href') === '#' + id);
        });
    }

    var visible = new Map();

    var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                visible.set(entry.target.id, entry.boundingClientRect.top);
            } else {
                visible.delete(entry.target.id);
            }
        });

        if (!visible.size) return;

        // 取当前最靠近视口顶部的章节
        var current = null;
        var minTop = Infinity;
        visible.forEach(function (top, id) {
            if (top < minTop) {
                minTop = top;
                current = id;
            }
        });

        if (current) setActive(current);
    }, {
        rootMargin: '-72px 0px -55% 0px',
        threshold: 0
    });

    sections.forEach(function (section) { observer.observe(section); });
})();
