const SPHERE_URL = "https://lipu-jpg.github.io/sphere-geo-demo/";

function OnAddinLoad(ribbonUI) {
  window.ribbonUI = ribbonUI;
  return true;
}

function OnOpen3DDialog() {
  try {
    if (typeof wps !== "undefined" && wps.ShowDialog) {
      wps.ShowDialog(SPHERE_URL, "单位超球面 S255 实时 3D 交互演示", 1220, 720, false);
    } else {
      window.open(SPHERE_URL, "_blank");
    }
  } catch (e) {
    alert("打开 3D 弹窗失败: " + e.message);
  }
}

function OnOpen3DTaskPane() {
  try {
    if (typeof wps !== "undefined" && wps.CreateTaskPane) {
      let pane = wps.CreateTaskPane(SPHERE_URL);
      pane.Visible = true;
    } else if (typeof wps !== "undefined" && wps.ShowDialog) {
      wps.ShowDialog(SPHERE_URL, "单位超球面 S255 实时 3D 交互演示", 1220, 720, false);
    }
  } catch (e) {
    alert("打开侧边栏失败: " + e.message);
  }
}
