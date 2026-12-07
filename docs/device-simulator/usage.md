---
last_update:
  date: 2026-12-07
  author: 油腻樵夫
sidebar_label: 使用步骤
---

# 模拟器使用步骤

## 1、解压HiCarSimulator压缩包

Windows系统运行HiCarSimulator.exe：

![Windows 运行 HiCarSimulator.exe](img/win-run.png)

Mac系统请先确保电脑中已配置JDK环境（JDK27存在问题，请使用其他版本如JDK11、JDK21、JDK25），然后运行mac_start.sh脚本启动软件：

![Mac 运行 mac_start.sh](img/mac-run.png)

## 2、刷新连接设备

![点击刷新设备](img/refresh-device.png)

点击“刷新设备”，确保手机正常连接到模拟器，左上角显示出手机的SN号。

## 3、添加应用白名单

点击“添加白名单”可将未上架HiCar的应用添加到模拟器上使用，输入应用名称、应用包名并选择应用类型，若勾选“支持分屏”选项，地图导航状态下打开应用可进入分屏显示。添加白名单后，下次连接生效。

![添加应用白名单](img/app-whitelist.jpg)

地图应用发起导航后打开支持分屏的应用（当前仅包含音乐类应用），进入分屏状态：

![分屏显示效果](img/split-screen.jpg)

## 4、创建HiCar屏幕

将手机解锁后点击“创建HiCar屏幕”，由于系统安全管控限制无法在手机锁屏状态下创建HiCar屏幕。

![创建HiCar屏幕入口](img/create-screen-1.png)

![选择车机类型和车机尺寸](img/create-screen-2.png)

选择车机类型和车机尺寸，点击确认：

等待系统创建HiCar屏幕，成功后显示以下界面：

![创建成功后的界面](img/screen-created.jpg)

## 5、断连HiCar

若需创建其他尺寸车机屏幕，请先点击“断连HiCar”按钮将本次连接断开后重新创建新的HiCar屏幕。

![断连HiCar](img/disconnect.png)

## 6、HiCar语音功能

点击语音球唤醒小艺语音，对着手机麦克风讲话可使用HiCar语音功能：

![语音球](img/voice.jpg)

## 7、模拟器使用常见问题

1、若模拟器中打开应用的某个页面出现黑屏，可能是该页面设置了隐私页面无法在投屏场景使用，请将应用迁移到手机，关闭该隐私窗口

2、模拟器内若出现dock区、卡片、壁纸消失，大概率是出现了脏数据，建议执行以下命令清除HiCar缓存后重新创建HiCar屏幕：

```bash
hdc shell bm clean -n com.huawei.hmos.hicar -d
```
