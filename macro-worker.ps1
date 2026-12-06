Add-Type -TypeDefinition @"
using System;
using System.Text;
using System.Threading;
using System.Runtime.InteropServices;

public class OmayMacroEngine {
  [StructLayout(LayoutKind.Sequential)]
  public struct INPUT {
    public uint type;
    public INPUTUNION U;
  }

  [StructLayout(LayoutKind.Explicit)]
  public struct INPUTUNION {
    [FieldOffset(0)] public MOUSEINPUT mi;
    [FieldOffset(0)] public KEYBDINPUT ki;
  }

  [StructLayout(LayoutKind.Sequential)]
  public struct MOUSEINPUT {
    public int dx, dy;
    public uint mouseData, dwFlags, time;
    public IntPtr dwExtraInfo;
  }

  [StructLayout(LayoutKind.Sequential)]
  public struct KEYBDINPUT {
    public ushort wVk;
    public ushort wScan;
    public uint dwFlags;
    public uint time;
    public IntPtr dwExtraInfo;
  }

  public delegate bool EnumWindowsProc(IntPtr hWnd, IntPtr lParam);

  [DllImport("user32.dll", SetLastError = true)]
  public static extern uint SendInput(uint nInputs, INPUT[] pInputs, int cbSize);

  [DllImport("user32.dll")]
  public static extern uint MapVirtualKey(uint uCode, uint uMapType);

  [DllImport("user32.dll")]
  public static extern IntPtr GetForegroundWindow();

  [DllImport("user32.dll")]
  public static extern bool SetForegroundWindow(IntPtr hWnd);

  [DllImport("user32.dll")]
  public static extern bool BringWindowToTop(IntPtr hWnd);

  [DllImport("user32.dll")]
  public static extern bool ShowWindow(IntPtr hWnd, int nCmdShow);

  [DllImport("user32.dll")]
  public static extern bool IsIconic(IntPtr hWnd);

  [DllImport("user32.dll")]
  public static extern bool EnumWindows(EnumWindowsProc lpEnumFunc, IntPtr lParam);

  [DllImport("user32.dll")]
  public static extern uint GetWindowThreadProcessId(IntPtr hWnd, out uint lpdwProcessId);

  [DllImport("user32.dll")]
  public static extern bool IsWindowVisible(IntPtr hWnd);

  [DllImport("user32.dll")]
  public static extern bool AttachThreadInput(uint idAttach, uint idAttachTo, bool fAttach);

  [DllImport("kernel32.dll")]
  public static extern uint GetCurrentThreadId();

  private const uint INPUT_MOUSE = 0;
  private const uint INPUT_KEYBOARD = 1;
  private const uint MOUSEEVENTF_MOVE = 0x0001;
  private const uint MOUSEEVENTF_LEFTDOWN = 0x0002;
  private const uint MOUSEEVENTF_LEFTUP = 0x0004;
  private const uint MOUSEEVENTF_RIGHTUP = 0x0010;
  private const uint KEYEVENTF_EXTENDEDKEY = 0x0001;
  private const uint KEYEVENTF_KEYUP = 0x0002;
  private const uint KEYEVENTF_SCANCODE = 0x0008;

  private static void SendMouseRaw(int dx, int dy, uint flags) {
    INPUT[] inp = new INPUT[1];
    inp[0].type = INPUT_MOUSE;
    inp[0].U.mi.dx = dx;
    inp[0].U.mi.dy = dy;
    inp[0].U.mi.mouseData = 0;
    inp[0].U.mi.dwFlags = flags;
    inp[0].U.mi.time = 0;
    inp[0].U.mi.dwExtraInfo = IntPtr.Zero;
    SendInput(1, inp, Marshal.SizeOf(typeof(INPUT)));
  }

  public static void RunMouseChaosSync(string action, int durationMs) {
    string act = (action ?? "").Trim().ToUpperInvariant();
    int dur = Math.Max(120, Math.Min(15000, durationMs > 0 ? durationMs : 1200));
    Random rng = new Random();
    if (act == "HOLD_LEFT") {
      int elapsed = 0;
      while (elapsed < dur) {
        SendMouseRaw(0, 0, MOUSEEVENTF_LEFTDOWN);
        int hold = Math.Min(140, Math.Max(40, dur - elapsed));
        Thread.Sleep(hold);
        SendMouseRaw(0, 0, MOUSEEVENTF_LEFTUP);
        elapsed += hold;
        if (elapsed < dur) { Thread.Sleep(40); elapsed += 40; }
      }
    } else if (act == "FREEZE_LEFT") {
      int steps = Math.Max(10, dur / 50);
      for (int i = 0; i < steps; i++) { SendMouseRaw(0, 0, MOUSEEVENTF_LEFTUP); Thread.Sleep(50); }
    } else if (act == "RELEASE_ALL") {
      SendMouseRaw(0, 0, MOUSEEVENTF_LEFTUP | MOUSEEVENTF_RIGHTUP);
      ushort[] keys = new ushort[] { 0x20, 0x57, 0x41, 0x53, 0x44 };
      foreach (ushort k in keys) { SendHardwareScan(k, true, false); }
    } else if (act == "SLIP_LEFT") {
      for (int i = 0; i < 10; i++) { SendMouseRaw(-32, 24, MOUSEEVENTF_LEFTUP | MOUSEEVENTF_MOVE); Thread.Sleep(16); }
    } else if (act == "SLIP_RIGHT") {
      for (int i = 0; i < 10; i++) { SendMouseRaw(32, 24, MOUSEEVENTF_RIGHTUP | MOUSEEVENTF_MOVE); Thread.Sleep(16); }
    } else if (act == "DROP_BOTH") {
      int steps = Math.Max(12, Math.Min(40, dur / 20));
      for (int i = 0; i < steps; i++) { SendMouseRaw(0, 14, MOUSEEVENTF_LEFTUP | MOUSEEVENTF_RIGHTUP | MOUSEEVENTF_MOVE); Thread.Sleep(20); }
    } else if (act == "YANK_LEFT") {
      for (int i = 0; i < 12; i++) { SendMouseRaw(-48, 6, MOUSEEVENTF_MOVE); Thread.Sleep(12); }
    } else if (act == "YANK_RIGHT") {
      for (int i = 0; i < 12; i++) { SendMouseRaw(48, 6, MOUSEEVENTF_MOVE); Thread.Sleep(12); }
    } else if (act == "YEET_DOWN") {
      for (int i = 0; i < 16; i++) { SendMouseRaw(rng.Next(-16, 17), 56, MOUSEEVENTF_LEFTUP | MOUSEEVENTF_RIGHTUP | MOUSEEVENTF_MOVE); Thread.Sleep(14); }
    } else if (act == "SPIN") {
      int steps = Math.Max(20, dur / 16);
      for (int i = 0; i < steps; i++) {
        double a = i * 0.42;
        int dx = (int)Math.Round(Math.Cos(a) * 52);
        int dy = (int)Math.Round(Math.Sin(a) * 52);
        SendMouseRaw(dx, dy, MOUSEEVENTF_MOVE);
        Thread.Sleep(16);
      }
    } else if (act == "SHAKE") {
      int steps = Math.Max(20, dur / 18);
      for (int i = 0; i < steps; i++) {
        SendMouseRaw(rng.Next(-62, 63), rng.Next(-54, 55), MOUSEEVENTF_MOVE);
        Thread.Sleep(18);
      }
    }
  }

  private static uint SendHardwareScan(ushort vk, bool keyUp, bool extended) {
    ushort scan = (ushort)MapVirtualKey(vk, 0);
    uint flags = (extended ? KEYEVENTF_EXTENDEDKEY : 0u) | (keyUp ? KEYEVENTF_KEYUP : 0u);
    INPUT[] inp = new INPUT[1];
    inp[0].type = INPUT_KEYBOARD;
    inp[0].U.ki.wVk = vk;
    inp[0].U.ki.wScan = scan;
    inp[0].U.ki.dwFlags = flags;
    inp[0].U.ki.time = 0;
    inp[0].U.ki.dwExtraInfo = IntPtr.Zero;
    return SendInput(1, inp, Marshal.SizeOf(typeof(INPUT)));
  }

  public static string DiagTest(IntPtr hWnd) {
    int sz = Marshal.SizeOf(typeof(INPUT));
    bool foc = FocusWindow(hWnd);
    Thread.Sleep(80);
    uint r1 = SendHardwareScan(0x70, false, false); // F1 down
    int err1 = Marshal.GetLastWin32Error();
    Thread.Sleep(30);
    uint r2 = SendHardwareScan(0x70, true, false);  // F1 up
    return "sizeof=" + sz + " hwnd=" + hWnd + " focus=" + foc + " fg=" + GetForegroundWindow() + " send=" + r1 + "/" + r2 + " err=" + err1;
  }

  public static void PressKeySync(int vk, int modVk, int holdMs, bool extended) {
    if (modVk > 0) {
      SendHardwareScan((ushort)modVk, false, false);
      Thread.Sleep(45);
    }
    SendHardwareScan((ushort)vk, false, extended);
    Thread.Sleep(Math.Max(35, holdMs));
    SendHardwareScan((ushort)vk, true, extended);
    if (modVk > 0) {
      Thread.Sleep(35);
      SendHardwareScan((ushort)modVk, true, false);
    }
  }

  public static void TypeTextSync(string text, int delayMs) {
    int d = Math.Max(6, delayMs);
    foreach (char ch in text.ToUpperInvariant()) {
      ushort vk = 0;
      if ((ch >= 'A' && ch <= 'Z') || (ch >= '0' && ch <= '9')) vk = (ushort)ch;
      else if (ch == ' ') vk = 0x20;
      if (vk > 0) {
        SendHardwareScan(vk, false, false);
        Thread.Sleep(6);
        SendHardwareScan(vk, true, false);
        Thread.Sleep(d);
      }
    }
  }

  public static IntPtr FindVisibleWindowByPid(uint targetPid) {
    IntPtr found = IntPtr.Zero;
    EnumWindows((hWnd, lParam) => {
      uint pid;
      GetWindowThreadProcessId(hWnd, out pid);
      if (pid == targetPid && IsWindowVisible(hWnd)) {
        found = hWnd;
        return false;
      }
      return true;
    }, IntPtr.Zero);
    return found;
  }

  public static bool FocusWindow(IntPtr hWnd) {
    if (hWnd == IntPtr.Zero) return false;
    IntPtr fg = GetForegroundWindow();
    if (fg == hWnd) return true;
    if (IsIconic(hWnd)) ShowWindow(hWnd, 9);

    uint dummy;
    uint fgThread = fg != IntPtr.Zero ? GetWindowThreadProcessId(fg, out dummy) : 0;
    uint targetThread = GetWindowThreadProcessId(hWnd, out dummy);
    uint curThread = GetCurrentThreadId();

    bool attachedFg = false;
    bool attachedTarget = false;
    try {
      if (fgThread != 0 && fgThread != curThread) attachedFg = AttachThreadInput(curThread, fgThread, true);
      if (targetThread != 0 && targetThread != curThread) attachedTarget = AttachThreadInput(curThread, targetThread, true);
      BringWindowToTop(hWnd);
      SetForegroundWindow(hWnd);
    } finally {
      if (attachedTarget) AttachThreadInput(curThread, targetThread, false);
      if (attachedFg) AttachThreadInput(curThread, fgThread, false);
    }
    return GetForegroundWindow() == hWnd;
  }
}
"@

[Console]::Out.WriteLine("READY")
[Console]::Out.Flush()

while ($null -ne ($line = [Console]::In.ReadLine())) {
  if ($line -eq "EXIT") { break }
  if ($line -eq "PING") {
    [Console]::Out.WriteLine("PONG")
    [Console]::Out.Flush()
    continue
  }
  $parts = $line -split "\|", 5
  $cmd = $parts[0]
  if ($cmd -eq "DIAG" -and $parts.Length -ge 2) {
    $target = $parts[1].Trim()
    $proc = Get-Process | Where-Object { $_.ProcessName -like "SC2*" } | Select-Object -First 1
    if ($proc) {
      $hwnd = $proc.MainWindowHandle
      if ($hwnd -eq [IntPtr]::Zero) { $hwnd = [OmayMacroEngine]::FindVisibleWindowByPid([uint32]$proc.Id) }
      [Console]::Out.WriteLine("DIAG_PID=" + $proc.Id + " " + [OmayMacroEngine]::DiagTest($hwnd))
    } else {
      [Console]::Out.WriteLine("DIAG_NO_PROC")
    }
    [Console]::Out.Flush()
    continue
  }
  if ($cmd -eq "FOCUS" -and $parts.Length -ge 2) {
    $target = $parts[1].Trim()
    if ($target -ne "" -and $target -ne "Active Window") {
      $hwnd = [IntPtr]::Zero
      $proc = Get-Process | Where-Object { $_.MainWindowTitle -like "*$target*" -and $_.MainWindowHandle -ne 0 } | Select-Object -First 1
      if (-not $proc -and ($target -match "starcraft|sc2")) {
        $proc = Get-Process | Where-Object { $_.ProcessName -like "SC2*" } | Select-Object -First 1
      }
      if (-not $proc) {
        $proc = Get-Process | Where-Object { $_.ProcessName -like "*$target*" } | Select-Object -First 1
      }
      if ($proc) {
        $hwnd = $proc.MainWindowHandle
        if ($hwnd -eq [IntPtr]::Zero) {
          $hwnd = [OmayMacroEngine]::FindVisibleWindowByPid([uint32]$proc.Id)
        }
        if ($hwnd -ne [IntPtr]::Zero) {
          $alreadyFg = ([OmayMacroEngine]::GetForegroundWindow() -eq $hwnd)
          $ok = [OmayMacroEngine]::FocusWindow($hwnd)
          if (-not $alreadyFg) { Start-Sleep -Milliseconds 130 }
        }
      }
    }
  } elseif ($cmd -eq "KEY" -and $parts.Length -ge 5) {
    [OmayMacroEngine]::PressKeySync([int]$parts[1], [int]$parts[2], [int]$parts[3], ($parts[4] -eq "1"))
  } elseif ($cmd -eq "MOUSE" -and $parts.Length -ge 3) {
    [OmayMacroEngine]::RunMouseChaosSync($parts[1], [int]$parts[2])
  } elseif ($cmd -eq "TYPE" -and $parts.Length -ge 3) {
    [OmayMacroEngine]::TypeTextSync($parts[1], [int]$parts[2])
  } elseif ($cmd -eq "WAIT" -and $parts.Length -ge 2) {
    Start-Sleep -Milliseconds ([int]$parts[1])
  }
}
