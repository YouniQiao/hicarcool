import React, {useEffect, useMemo, useRef, useState} from 'react';
import Layout from '@theme/Layout';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import useBaseUrl from '@docusaurus/useBaseUrl';
import Translate, {translate} from '@docusaurus/Translate';
import styles from './guestbook.module.css';
import artalkI18n from './artalk-i18n.json';

const SITE_NAME = 'hicar.cool 留言板';
const PAGE_KEY = '/guestbook';

const NICK_ZH = [
  '爱开车的松鼠', '路过的柴犬', '听歌的橘猫', '开夜车的猫头鹰', '悄悄话刺猬',
  '导航员海豚', '喝咖啡的企鹅', '慢半拍考拉', '飘过的云朵', '喜欢晚风的鹿',
  '兜风的柯基', '看路的浣熊', '追光的萤火虫', '加满油的乌龟', '听电台的鲸鱼',
  '迷路的羊驼', '会唱歌的蛙', '熬夜的熊猫', '可靠的狐狸', '开快车的兔子',
  '爱导航的白鹭', '摸鱼的猫', '认真看路的鹰', '雨天里的兔子', '逛逛的蜗牛',
];

const NICK_EN = [
  'Driving Squirrel', 'Night Owl', 'Singing Penguin', 'Roadwise Cat', 'Happy Corgi',
  'Chill Koala', 'Sunny Otter', 'Lost Alpaca', 'Radio Whale', 'Curious Raccoon',
  'Late-night Panda', 'Careful Fox', 'Fast Turtle', 'Cloudy Sheep', 'Wandering Bear',
];

function pickNick(locale) {
  const pool = locale === 'en' ? NICK_EN : NICK_ZH;
  return pool[Math.floor(Math.random() * pool.length)];
}

function artalkServer() {
  if (typeof window === 'undefined') return 'https://artalk.hicar.cool';
  const h = window.location.hostname;
  if (h === 'localhost' || h === '127.0.0.1') return 'http://localhost:8086';
  return 'https://artalk.hicar.cool';
}

export default function Guestbook() {
  const {i18n} = useDocusaurusContext();
  const locale = i18n && i18n.currentLocale === 'en' ? 'en' : 'zh-CN';
  const artalkRef = useRef(null);
  const rootRef = useRef(null);
  const [q, setQ] = useState('');
  const [ready, setReady] = useState(false);
  const [lightbox, setLightbox] = useState(null);
  const [anonMode, setAnonMode] = useState(false);
  const [results, setResults] = useState(null);
  const [searching, setSearching] = useState(false);

  const artalkJs = useBaseUrl('/js/artalk/Artalk.iife.js');
  const artalkCss = useBaseUrl('/js/artalk/Artalk.css');

  useEffect(() => {
    let cancelled = false;
    let poll = null;
    let cleanupTheme = null;
    let rafId = null;
    const loadScript = (src) =>
      new Promise((res, rej) => {
        if (document.querySelector(`script[src="${src}"]`)) return res();
        const el = document.createElement('script');
        el.src = src;
        el.async = true;
        el.onload = () => res();
        el.onerror = () => rej(new Error('failed to load ' + src));
        document.head.appendChild(el);
      });
    (async () => {
      await loadScript(artalkJs);
      if (cancelled) return;
      const Artalk = window.Artalk;
      artalkRef.current = Artalk.init({
        el: rootRef.current,
        pageKey: PAGE_KEY,
        pageTitle: 'Guestbook',
        site: SITE_NAME,
        server: artalkServer(),
        locale: {
          ...(locale === 'en' ? artalkI18n.en : artalkI18n['zh-CN']),
          skipVerify: locale === 'en' ? 'Comment anonymously' : '匿名留言',
        },
        darkMode: 'auto',
        versionCheck: false,
        placeholder: locale === 'en' ? 'Say something… (Markdown supported)' : '说点什么吧…（支持 Markdown）',
        noComment: locale === 'en' ? 'No messages yet — be the first!' : '还没有留言，来坐第一个沙发吧～',
        sendBtn: locale === 'en' ? 'Send' : '发送',
        pagination: {pageSize: 20, readMore: true, autoLoad: false},
        avatarURLBuilder: (c) => {
          // 登录用户（邮箱已验证）→ 用邮箱对应的 Gravatar/QQ 头像（Artalk 默认逻辑：mirror + email_encrypted + params）
          if (c.is_verified && c.email_encrypted) {
            return `https://www.gravatar.cn/avatar/${c.email_encrypted}?d=identicon`;
          }
          // 匿名访客 → 用昵称做种子的 DiceBear 头像
          const seed = encodeURIComponent(c.nick || ('u' + c.id));
          return `https://api.dicebear.com/9.x/thumbs/svg?seed=${seed}&backgroundColor=b6e3f4,c0aede,d1d4f9,ffd5dc,ffdfbf`;
        },
        gravatar: {mirror: 'https://www.gravatar.cn/avatar/', params: 'd=identicon'},
      });
      // 评论真的渲染出来才关 loading：
      //（mounted 太早 → 编辑器有、评论区空 ✗；list-loaded 也早 ~150ms，DOM 还没建 ✗）
      let listLoaded = false;
      let done = false;
      const finishLoading = () => {
        if (done) return;
        done = true;
        setReady(true);
      };
      if (artalkRef.current && artalkRef.current.on) {
        artalkRef.current.on('list-failed', finishLoading);
        artalkRef.current.on('list-loaded', () => {
          listLoaded = true;
        });
      }
      // 不看事件（都比真实 DOM 早 ✗），直接盯 DOM：
      //   有 .atk-comment → 放行  |  列表已加载且 0 条 → 空状态文案出现 → 放行
      const rafLoop = () => {
        if (cancelled || done) return;
        const root = rootRef.current;
        if (
          root &&
          (root.querySelector('.atk-comment') ||
            (listLoaded && root.querySelector('.atk-list-no-comment')))
        ) {
          finishLoading();
          return;
        }
        rafId = requestAnimationFrame(rafLoop);
      };
      rafId = requestAnimationFrame(rafLoop);
      // 兜底：6s 还没好也放出来（避免卡死在 loading）
      setTimeout(finishLoading, 6000);

      // 同步 Docusaurus 主题切换 → 挂件（darkMode:'auto' 只认系统 prefers-color-scheme ✗，不认 data-theme ✗）
      const syncDark = () => {
        const dark = document.documentElement.getAttribute('data-theme') === 'dark';
        try {
          artalkRef.current && artalkRef.current.setDarkMode(dark);
        } catch (e) {
          /* ignore */
        }
      };
      syncDark();
      const themeObs = new MutationObserver(syncDark);
      themeObs.observe(document.documentElement, {attributes: true, attributeFilter: ['data-theme']});
      cleanupTheme = () => themeObs.disconnect();

    // 匿名留言无需填写邮箱：给空的 .atk-email 预填占位邮箱（由昵称派生，同时决定 Gravatar 种子）
    const fillPlaceholderEmail = (forceNick) => {
      const root = rootRef.current;
      if (!root) return;
      const emailEl = root.querySelector('.atk-email') || root.querySelector('input[type=email]');
      if (!emailEl || emailEl.value.trim()) return;
      const nick = forceNick || (root.querySelector('.atk-name') || {}).value || 'guest';
      let h = 0;
      for (let i = 0; i < nick.length; i++) h = (h * 31 + nick.charCodeAt(i)) >>> 0;
      const fake = 'guest-' + h.toString(36) + '@guest.hicar.cool';
      const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set;
      setter.call(emailEl, fake);
      emailEl.dispatchEvent(new Event('input', {bubbles: true}));
      emailEl.dispatchEvent(new Event('change', {bubbles: true}));
    };

      // 匿名模式检测：.atk-name 昵称框可见 = 匿名留言状态
      poll = setInterval(() => {
        const el = rootRef.current && rootRef.current.querySelector('.atk-name');
        const vis = !!el && el.offsetParent !== null;
        setAnonMode((prev) => (prev === vis ? prev : vis));
        if (vis) fillPlaceholderEmail();
        // 把「头像 by gravatar.cn」注入挂件底部（与 Powered By Artalk 同一行右侧）
        const footer = rootRef.current.querySelector('.atk-list-footer');
        if (footer && !footer.querySelector('.gb-avatar-credit')) {
          const span = document.createElement('span');
          span.className = 'gb-avatar-credit';
          span.innerHTML =
            (locale === 'en' ? 'Avatars by ' : '头像 by ') +
            '<a href="https://gravatar.cn" target="_blank" rel="noopener noreferrer">gravatar.cn</a>';
          footer.appendChild(span);
        }
        // 从「账号登录」切回来 → 自动弹出登录弹窗
        try {
          if (sessionStorage.getItem('gbOpenLogin') === '1') {
            const loginBtn = [...rootRef.current.querySelectorAll('button')].find((b) => b.textContent.trim() === '登录');
            if (loginBtn) {
              sessionStorage.removeItem('gbOpenLogin');
              loginBtn.click();
            }
          }
        } catch (e) {
          /* ignore */
        }
      }, 400);
    })();

    // 留言板场景下邮箱无需用户填：发送前自动补一个由昵称派生的占位邮箱（同时决定头像种子）
    const root = rootRef.current;
    const onCaptureClick = (e) => {
      const btn = e.target && e.target.closest ? e.target.closest('.atk-send-btn') : null;
      if (!btn) return;
      fillPlaceholderEmail();
    };
    if (root) root.addEventListener('click', onCaptureClick, true);
    const onImageClick = (e) => {
      const img = e.target && e.target.closest ? e.target.closest('.atk-content img') : null;
      if (img) {
        e.preventDefault();
        setLightbox(img.currentSrc || img.src);
      }
    };
    if (root) root.addEventListener('click', onImageClick);

    return () => {
      cancelled = true;
      if (poll) clearInterval(poll);
      if (rafId) cancelAnimationFrame(rafId);
      if (cleanupTheme) cleanupTheme();
      if (root) root.removeEventListener('click', onCaptureClick, true);
      if (root) root.removeEventListener('click', onImageClick);
      if (artalkRef.current && artalkRef.current.destroy) artalkRef.current.destroy();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [artalkJs]);

  // 搜索结果点击 → 滚到对应评论并高亮
  const jumpToComment = (id) => {
    const el = document.getElementById('atk-comment-' + id);
    if (!el) return;
    el.scrollIntoView({behavior: 'smooth', block: 'center'});
    el.classList.add('gb-flash');
    setTimeout(() => el.classList.remove('gb-flash'), 1800);
  };

  // 灯箱：Esc 关闭
  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setLightbox(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightbox]);

  const switchToLogin = () => {
    try {
      localStorage.removeItem('ArtalkUser');
      sessionStorage.setItem('gbOpenLogin', '1');
    } catch (e) {
      /* ignore */
    }
    window.location.reload();
  };

  const doSearch = async (e) => {
    e.preventDefault();
    const kw = q.trim();
    if (!kw) {
      setResults(null);
      return;
    }
    setSearching(true);
    try {
      const url =
        artalkServer() +
        '/api/v2/comments?' +
        new URLSearchParams({
          site_name: SITE_NAME,
          page_key: PAGE_KEY,
          search: kw,
          scope: 'page',
          limit: '100',
        }).toString();
      const r = await fetch(url);
      const d = await r.json();
      setResults({q: kw, items: d.comments || [], count: d.count || 0});
    } catch (err) {
      setResults({q: kw, items: [], count: 0, error: true});
    }
    setSearching(false);
  };

  const randomNick = () => {
    const name = pickNick(locale);
    const root = rootRef.current;
    if (!root) return;
    const nickInput = root.querySelector('.atk-name') || [...root.querySelectorAll('input')].find((el) => /昵称|name|nick/i.test((el.placeholder || '') + ' ' + (el.getAttribute('aria-label') || '')));
    if (!nickInput) return;
    const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set;
    setter.call(nickInput, name);
    nickInput.dispatchEvent(new Event('input', {bubbles: true}));
    nickInput.dispatchEvent(new Event('change', {bubbles: true}));
    nickInput.focus();
    // 换成新昵称后，占位邮箱也随之换（更自然）
    const emailEl = root.querySelector('.atk-email') || root.querySelector('input[type=email]');
    if (emailEl) {
      const setterE = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set;
      setterE.call(emailEl, '');
      emailEl.dispatchEvent(new Event('input', {bubbles: true}));
      fillPlaceholderEmail(name);
    }
  };

  return (
    <Layout title={translate({message: '留言板'})} description={translate({message: '说点什么，聊聊 HiCar 与车机体验'})}>
      <link rel="stylesheet" href={artalkCss} />
      <div className={styles.pageWrap}>
        <div className="container">
          <div className={styles.hero}>
            <h1 className={styles.heroTitle}>
              <Translate>留言板</Translate>
            </h1>
            <p className={styles.heroDesc}>
              <Translate>说说你的 HiCar 体验、问题或建议。</Translate>
            </p>
          </div>

          <div className={styles.toolbar}>
            {anonMode && (
              <>
                <button type="button" className={styles.btn} onClick={randomNick}>
                  🎲 <Translate>随机昵称</Translate>
                </button>
                <button type="button" className={styles.btnGhost} onClick={switchToLogin}>
                  <Translate>账号登录</Translate>
                </button>
              </>
            )}
            <form className={styles.searchForm} onSubmit={doSearch}>
              <input
                className={styles.searchInput}
                type="search"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder={translate({message: '搜索留言和回复…'})}
              />
              <button type="submit" className={styles.btn} disabled={searching}>
                <Translate>搜索</Translate>
              </button>
              {results && (
                <button
                  type="button"
                  className={styles.btnGhost}
                  onClick={() => {
                    setQ('');
                    setResults(null);
                  }}>
                  <Translate>清除</Translate>
                </button>
              )}
            </form>
          </div>

          {results && (
            <div className={styles.searchBox}>
              <div className={styles.searchTitle}>
                <Translate>搜索结果</Translate>：<code>{results.q}</code>
                <span className={styles.searchCount}>
                  {' '}
                  · {results.count} <Translate>条</Translate>
                </span>
              </div>
              {results.error ? (
                <p className={styles.searchEmpty}><Translate>搜索失败，请稍后重试</Translate></p>
              ) : results.items.length === 0 ? (
                <p className={styles.searchEmpty}>
                  <Translate>没有找到相关留言</Translate>
                </p>
              ) : (
                <ul className={styles.searchList}>
                  {results.items.map((c) => (
                    <li key={c.id} className={styles.searchItem} role="button" tabIndex={0} title="点击跳转到该留言" onClick={() => jumpToComment(c.id)}>
                      <span className={styles.searchNick}>{c.nick || '匿名'}</span>
                      <span className={styles.searchDate}>{(c.date || '').slice(0, 16)}</span>
                      <div className={styles.searchContent} dangerouslySetInnerHTML={{__html: c.content_marked || c.content}} />
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}

          {!ready && (
            <div className={styles.loading}>
              <div className={styles.loadingDots}>
                <span />
                <span />
                <span />
              </div>
              <p className={styles.loadingText}>
                <Translate>留言区加载中，马上就好…</Translate>
              </p>
            </div>
          )}
          <div className={styles.artalk} ref={rootRef} id="artalk-comments" />
          {lightbox && (
            <div className={styles.lightbox} onClick={() => setLightbox(null)} title="点击任意处关闭（Esc）">
              <span className={styles.lightboxClose} aria-hidden="true">✕</span>
              <img src={lightbox} alt="" />
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}
