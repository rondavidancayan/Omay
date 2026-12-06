Add-Type -AssemblyName System.Windows.Forms
Add-Type -AssemblyName System.Drawing

Add-Type @"
using System;
using System.Runtime.InteropServices;
using System.Windows.Forms;

public class ClickThroughForm : Form {
    [DllImport("user32.dll")]
    public static extern int GetWindowLong(IntPtr hwnd, int index);
    [DllImport("user32.dll")]
    public static extern int SetWindowLong(IntPtr hwnd, int index, int newStyle);
    [DllImport("user32.dll")]
    public static extern bool SetWindowPos(IntPtr hWnd, IntPtr hWndInsertAfter, int X, int Y, int cx, int cy, uint uFlags);
    [DllImport("user32.dll")]
    public static extern bool ShowWindow(IntPtr hWnd, int nCmdShow);
    [DllImport("user32.dll")]
    public static extern bool SetLayeredWindowAttributes(IntPtr hwnd, uint crKey, byte bAlpha, uint dwFlags);

    public static readonly IntPtr HWND_TOPMOST = new IntPtr(-1);

    protected override bool ShowWithoutActivation { get { return true; } }

    protected override CreateParams CreateParams {
        get {
            CreateParams cp = base.CreateParams;
            cp.ExStyle |= 0x00000080; // WS_EX_TOOLWINDOW
            cp.ExStyle |= 0x08000000; // WS_EX_NOACTIVATE
            cp.ExStyle |= 0x00000020; // WS_EX_TRANSPARENT (click-through)
            cp.ExStyle |= 0x00000008; // WS_EX_TOPMOST
            return cp;
        }
    }
}
"@

[System.Windows.Forms.Application]::EnableVisualStyles()

$form = New-Object ClickThroughForm
$form.FormBorderStyle = [System.Windows.Forms.FormBorderStyle]::None
$form.StartPosition = [System.Windows.Forms.FormStartPosition]::Manual
$form.Size = New-Object System.Drawing.Size(440, 74)
$form.BackColor = [System.Drawing.Color]::FromArgb(12, 16, 26)
$form.Opacity = 0.92
$form.TopMost = $true
$form.ShowInTaskbar = $false

$screen = [System.Windows.Forms.Screen]::PrimaryScreen.WorkingArea
$form.Location = New-Object System.Drawing.Point(([int](($screen.Width - $form.Width) / 2)), 26)

$accent = New-Object System.Windows.Forms.Panel
$accent.Size = New-Object System.Drawing.Size(6, 74)
$accent.Location = New-Object System.Drawing.Point(0, 0)
$accent.BackColor = [System.Drawing.Color]::FromArgb(16, 185, 129)
$form.Controls.Add($accent)

$titleLbl = New-Object System.Windows.Forms.Label
$titleLbl.Location = New-Object System.Drawing.Point(18, 10)
$titleLbl.Size = New-Object System.Drawing.Size(410, 24)
$titleLbl.Font = New-Object System.Drawing.Font("Segoe UI", 11, [System.Drawing.FontStyle]::Bold)
$titleLbl.ForeColor = [System.Drawing.Color]::FromArgb(0, 242, 234)
$titleLbl.Text = ""
$form.Controls.Add($titleLbl)

$subLbl = New-Object System.Windows.Forms.Label
$subLbl.Location = New-Object System.Drawing.Point(18, 36)
$subLbl.Size = New-Object System.Drawing.Size(410, 28)
$subLbl.Font = New-Object System.Drawing.Font("Segoe UI", 12, [System.Drawing.FontStyle]::Bold)
$subLbl.ForeColor = [System.Drawing.Color]::White
$subLbl.Text = ""
$form.Controls.Add($subLbl)

$hideTimer = New-Object System.Windows.Forms.Timer
$hideTimer.Interval = 3500
$hideTimer.Add_Tick({
    $hideTimer.Stop()
    $form.Hide()
})

$queue = [System.Collections.Concurrent.ConcurrentQueue[string]]::new()

# Background stdin reader
$readerRunspace = [runspacefactory]::CreateRunspace()
$readerRunspace.Open()
$readerRunspace.SessionStateProxy.SetVariable("queue", $queue)
$ps = [powershell]::Create()
$ps.Runspace = $readerRunspace
$null = $ps.AddScript({
    while ($true) {
        $line = [Console]::In.ReadLine()
        if ($null -eq $line) { break }
        if ($line.Trim() -ne "") { $queue.Enqueue($line) }
    }
})
$null = $ps.BeginInvoke()

$pollTimer = New-Object System.Windows.Forms.Timer
$pollTimer.Interval = 80
$pollTimer.Add_Tick({
    $msg = $null
    while ($queue.TryDequeue([ref]$msg)) {
        $parts = $msg -split '\|', 4
        $side = if ($parts.Length -ge 1) { $parts[0] } else { "help" }
        $top = if ($parts.Length -ge 2) { $parts[1] } else { "Viewer sent a gift!" }
        $bot = if ($parts.Length -ge 3) { $parts[2] } else { "" }

        if ($side -eq "troll") {
            $accent.BackColor = [System.Drawing.Color]::FromArgb(255, 42, 95)
            $titleLbl.ForeColor = [System.Drawing.Color]::FromArgb(253, 164, 175)
        } else {
            $accent.BackColor = [System.Drawing.Color]::FromArgb(16, 185, 129)
            $titleLbl.ForeColor = [System.Drawing.Color]::FromArgb(52, 211, 153)
        }
        $titleLbl.Text = $top
        $subLbl.Text = $bot
        if (-not $form.Visible) { $form.Show() }
        [ClickThroughForm]::ShowWindow($form.Handle, 8) | Out-Null
        [ClickThroughForm]::SetLayeredWindowAttributes($form.Handle, 0, 240, 2) | Out-Null
        [ClickThroughForm]::SetWindowPos($form.Handle, [ClickThroughForm]::HWND_TOPMOST, $form.Left, $form.Top, $form.Width, $form.Height, 0x0010 -bor 0x0040) | Out-Null
        $hideTimer.Stop()
        $hideTimer.Start()
    }
})
$pollTimer.Start()

[System.Windows.Forms.Application]::Run()
