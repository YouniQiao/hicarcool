---
last_update:
  date: 2026-12-07
  author: 油腻樵夫
sidebar_label: Usage
---

# Using the Simulator

## 1. Unzip the HiCarSimulator archive

On Windows, run HiCarSimulator.exe:

![Running HiCarSimulator.exe on Windows](img/win-run.png)

On Mac, first make sure a JDK is configured on the computer (JDK 27 has issues — use another version such as JDK 11, JDK 21 or JDK 25), then run the mac_start.sh script to start the software:

![Running mac_start.sh on Mac](img/mac-run.png)

## 2. Refresh to connect the device

![Click Refresh Device](img/refresh-device.png)

Click "Refresh Device" to make sure the phone is properly connected to the simulator; the phone's SN will be shown in the upper-left corner.

## 3. Add an app whitelist

Click "Add Whitelist" to add apps that are not yet available on HiCar to the simulator. Enter the app name and package name, select the app type, and tick "Support split screen" if you want the app to open in split-screen mode while navigation is running. The whitelist takes effect on the next connection.

![Adding an app to the whitelist](img/app-whitelist.jpg)

After the map app starts navigation, open an app that supports split screen (currently only music apps) to enter split-screen mode:

![Split-screen mode](img/split-screen.jpg)

## 4. Create a HiCar screen

Unlock the phone, then click "Create HiCar Screen". Because of system security restrictions, a HiCar screen cannot be created while the phone is locked.

![Create HiCar Screen entry](img/create-screen-1.png)

![Select head unit type and size](img/create-screen-2.png)

Select the head unit type and size, then click confirm.

Wait for the system to create the HiCar screen; the following interface appears once it succeeds:

![Screen created](img/screen-created.jpg)

## 5. Disconnect HiCar

To create a head unit screen of another size, click "Disconnect HiCar" to end the current connection first, then create a new HiCar screen.

![Disconnect HiCar](img/disconnect.png)

## 6. HiCar voice

Click the voice ball to wake up Xiao Yi, then speak into the phone's microphone to use HiCar voice features:

![Voice ball](img/voice.jpg)

## 7. FAQ

1. If a page in an app shows a black screen in the simulator, the page is probably marked as private and cannot be used in projection scenarios. Move the app to the phone and close that private window.

2. If the dock, cards or wallpaper disappear in the simulator, it is most likely caused by dirty data. Run the following command to clear the HiCar cache, then create a HiCar screen again:

```bash
hdc shell bm clean -n com.huawei.hmos.hicar -d
```
