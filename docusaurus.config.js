// @ts-check
// Note: type annotations allow type checking and IDEs autocompletion

const lightCodeTheme = require('prism-react-renderer/themes/github');
const darkCodeTheme = require('prism-react-renderer/themes/dracula');

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'HUAWEI HiCar',
  tagline: 'is so cool',
  favicon: 'img/favicon.ico',

  // Set the production url of your site here
  url: 'https://hicar.cool',
  // Set the /<baseUrl>/ pathname under which your site is served
  // For GitHub pages deployment, it is often '/<projectName>/'
  baseUrl: '/',

  // GitHub pages deployment config.
  // If you aren't using GitHub pages, you don't need these.
  //organizationName: 'facebook', // Usually your GitHub org/user name.
  //projectName: 'docusaurus', // Usually your repo name.

  onBrokenLinks: 'throw',
  onBrokenMarkdownLinks: 'warn',

  // Even if you don't use internalization, you can use this field to set useful
  // metadata like html lang. For example, if your site is Chinese, you may want
  // to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: 'zh-CN',
    locales: ['en','zh-CN'],
  },

  scripts: [
    {src: 'https://hm.baidu.com/hm.js?8e09897518f8bb3092c89749c21192b4',  async: true},
    {
      src: 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-2685463470534337',
      async: true,
      crossorigin: 'anonymous',
    }
  ],

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: require.resolve('./sidebars.js'),
          showLastUpdateTime: true,
          // Please change this to your repo.
          // Remove this to remove the "edit this page" links.
          editUrl:
            'https://github.com/YouniQiao/hicarcool/tree/master/',
        },
        blog: {
          showReadingTime: true,
          blogSidebarCount: 'ALL',
          // Please change this to your repo.
          // Remove this to remove the "edit this page" links.
          editUrl:
            'https://github.com/YouniQiao/hicarcool/tree/master/',
        },
        theme: {
          customCss: require.resolve('./src/css/custom.css'),
        },

        //gtag: {
        //  trackingID: 'G-E9CNRTNYLT',
        //  anonymizeIP: true,
        //},

      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      algolia: {
        appId: '2WPYRLZSY3',
        apiKey: '7b371f8df5772d8b54dea8c676e70f34',
        indexName: 'hicar',
        contextualSearch: true,
        searchParameters: {},
      },

      // Replace with your project's social card
      image: 'img/docusaurus-social-card.jpg',
      // HiCar 数据服务地址（车型查询页用；可在页面地址后加 ?api= 临时覆盖）
      customFields: {
        hicarApiBase: 'https://api.hicar.club',
      },
      navbar: {
        title: 'HUAWEI HiCar',
        logo: {
          alt: 'My Site Logo',
          src: 'img/logo.svg',
        },
        items: [
          {
            type: 'dropdown',
            position: 'left',
            label: '指南',
            items: [
              {
                type: 'docSidebar',
                sidebarId: 'tutorialSidebar',
                label: '经典 HiCar',
              },
              {
                type: 'docSidebar',
                sidebarId: 'nextSidebar',
                label: 'Next HiCar',
              },
              {to: '/docs/next-diff', label: '有何差异'},
              
          ],
          },
          
          //{to: '/dev', label: '开发指南', position: 'left'},
          //{to: '/box', label: '周边设备', position: 'left'},
          {
            type: 'dropdown',
            position: 'left',
            label: '设备',
            items: [
              {to: '/box', label: '设备列表'},
              {
                type: 'docSidebar',
                sidebarId: 'deviceSidebar',
                label: '设备说明',
              },
              {
                type: 'docSidebar',
                sidebarId: 'simulatorSidebar',
                label: '设备模拟器',
              },   
            ],
          },
          {to: '/download', label: '下载', position: 'left'},
          {to: '/support', label: '车型查询', position: 'left'},
          // {
          //   type: 'docSidebar',
          //   sidebarId: 'deviceSidebar',
          //   position: 'left',
          //   label: '周边设备',
          // },
          {to: '/update', label: '更新记录', position: 'left'},
          {to: '/guestbook', label: '留言板', position: 'left'},
          //{
          //  type: 'docSidebar',
          //  sidebarId: 'faqSidebar',
          //  position: 'left',
          //  label: '常见问题',
          //},
          
          // {
          //   href: 'https://news.hicar.cool/',
          //   label: '最新消息',
          //   position: 'left',
          // },
          // {
          //   href: 'https://forum.hicar.cool/',
          //   label: '论坛',
          //   position: 'left',
          // },
          // {
          //   href: 'https://hicar.club/',
          //   label: 'HiCar资源',
          //   position: 'left',
          // },
          
          {
            type: 'dropdown',
            label: '官网信息',
            position: 'right',
            items: [
              {
                label: 'HiCar官网',
                href: 'https://consumer.huawei.com/cn/phones/hicar/',
              },
              {
                label: '支持的车型',
                href: 'https://consumer.huawei.com/cn/phones/hicar/available-car/',
              },
              {
                label: '支持的手机',
                href: 'https://consumer.huawei.com/cn/phones/hicar/available-phone/',
              },
              {
                label: '支持的应用',
                href: 'https://consumer.huawei.com/cn/phones/hicar/available-apps/',
              },
              {
                label: '开发者站点',
                href: 'https://developer.huawei.com/consumer/cn/doc/HiCar-Guides/service-introduction-0000001051010895',
              },
            ],
          },

          {
            type: 'localeDropdown',
            position: 'right',
          },

          {
            type: 'search',
            position: 'right',
          },
        ],
      },
      footer: {
        style: 'dark',
        links: [
          {
            title: 'Docs',
            items: [
              {
                label: '使用手册',
                to: '/docs/intro',
              },
              //{
              //  label: '开发指南',
              //  to: '/dev',
              //},
              {
                label: '周边设备',
                to: '/box',
              },
              {
                href: 'https://hicar.club/',
                label: 'HiCar资源',
              },
              
              //{
              //  label: '常见问题',
              //  to: '/docs/faq/intro',
              //},
              
              
            ],
          },
          {
            title: 'Support',
            items: [
              {
                label: '支持的车型',
                href: 'https://consumer.huawei.com/cn/phones/hicar/available-car/',
              },
              {
                label: '支持的手机',
                href: 'https://consumer.huawei.com/cn/phones/hicar/available-phone/',
              },
              {
                label: '支持的应用',
                href: 'https://consumer.huawei.com/cn/phones/hicar/available-apps/',
              },
              {
                label: '开发者站点',
                href: 'https://developer.huawei.com/consumer/cn/doc/HiCar-Guides/service-introduction-0000001051010895',
              },
            ],
          },
          {
            title: 'More',
            items: [
              {
                html: `
                    <img src="https://hicar.cool/img/wechatcode.png" alt="微信公众号" width="270"  />
                  `,
              },
              {
                label: '本站通过PC浏览效果更佳，域名 hicar.cool',
                href: 'https://hicar.cool',
              },
          
            ],
          },
        ],
        copyright: `Copyright © ${new Date().getFullYear()} HiCar情报站, Inc. Build with Docusaurus.`,
      },
      prism: {
        theme: lightCodeTheme,
        darkTheme: darkCodeTheme,
      },
    }),
};

module.exports = config;
