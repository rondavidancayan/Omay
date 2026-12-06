Add-Type -AssemblyName PresentationFramework, PresentationCore, WindowsBase

$depthFile = "C:\Users\ancay\.gemini\antigravity\scratch\tikpulse\game-queue\digging_depth.txt"
$queueFile = "C:\Users\ancay\.gemini\antigravity\scratch\tikpulse\game-queue\digging_queue.txt"
$pidFile   = "C:\Users\ancay\.gemini\antigravity\scratch\tikpulse\game-queue\digging_hud.pid"

# Single-instance guard
if (Test-Path $pidFile) {
  try {
    $oldPid = [int](Get-Content $pidFile -Raw).Trim()
    if ($oldPid -and $oldPid -ne $PID) {
      Stop-Process -Id $oldPid -Force -ErrorAction SilentlyContinue
    }
  } catch {}
}
Set-Content -Path $pidFile -Value $PID

[xml]$xaml = @"
<Window xmlns="http://schemas.microsoft.com/winfx/2006/xaml/presentation"
        xmlns:x="http://schemas.microsoft.com/winfx/2006/xaml"
        Title="OMAY Dig Goal HUD"
        Width="360" SizeToContent="Height"
        WindowStyle="None" AllowsTransparency="True" Background="Transparent"
        Topmost="True" ShowInTaskbar="False" ResizeMode="NoResize"
        Left="20" Top="84">
  <Window.Resources>
    <Style x:Key="GhostBtn" TargetType="Button">
      <Setter Property="Background" Value="#12FFFFFF"/>
      <Setter Property="Foreground" Value="#94A3B8"/>
      <Setter Property="BorderBrush" Value="#24FFFFFF"/>
      <Setter Property="BorderThickness" Value="1"/>
      <Setter Property="FontFamily" Value="Segoe UI"/>
      <Setter Property="FontSize" Value="10"/>
      <Setter Property="FontWeight" Value="Bold"/>
      <Setter Property="Cursor" Value="Hand"/>
      <Setter Property="Template">
        <Setter.Value>
          <ControlTemplate TargetType="Button">
            <Border x:Name="bd" CornerRadius="7" Background="{TemplateBinding Background}"
                    BorderBrush="{TemplateBinding BorderBrush}" BorderThickness="{TemplateBinding BorderThickness}">
              <ContentPresenter HorizontalAlignment="Center" VerticalAlignment="Center"/>
            </Border>
            <ControlTemplate.Triggers>
              <Trigger Property="IsMouseOver" Value="True">
                <Setter TargetName="bd" Property="Background" Value="#26FFFFFF"/>
                <Setter Property="Foreground" Value="#FFFFFF"/>
              </Trigger>
            </ControlTemplate.Triggers>
          </ControlTemplate>
        </Setter.Value>
      </Setter>
    </Style>
    <Style x:Key="AccentBtn" TargetType="Button" BasedOn="{StaticResource GhostBtn}">
      <Setter Property="Background" Value="#1A38BDF8"/>
      <Setter Property="BorderBrush" Value="#8838BDF8"/>
      <Setter Property="Foreground" Value="#E0F2FE"/>
    </Style>
  </Window.Resources>

  <Border CornerRadius="16" BorderThickness="1" BorderBrush="#2A3A54" Padding="0">
    <Border.Background>
      <LinearGradientBrush StartPoint="0,0" EndPoint="0,1">
        <GradientStop Color="#F20B101B" Offset="0"/>
        <GradientStop Color="#F5060910" Offset="1"/>
      </LinearGradientBrush>
    </Border.Background>
    <Border.Effect>
      <DropShadowEffect BlurRadius="26" ShadowDepth="8" Opacity="0.72" Color="#000000"/>
    </Border.Effect>

    <StackPanel>
      <!-- Subtle Premium Top Accent Strip -->
      <Border Height="2.5" CornerRadius="16,16,0,0">
        <Border.Background>
          <LinearGradientBrush StartPoint="0,0" EndPoint="1,0">
            <GradientStop Color="#0EA5E9" Offset="0"/>
            <GradientStop Color="#25F4EE" Offset="0.5"/>
            <GradientStop Color="#4ADE80" Offset="1"/>
          </LinearGradientBrush>
        </Border.Background>
      </Border>

      <StackPanel Margin="15,11,15,13">
        <!-- Top Bar -->
        <DockPanel LastChildFill="True">
          <StackPanel DockPanel.Dock="Right" Orientation="Horizontal" VerticalAlignment="Center">
            <Border x:Name="BadgeShield" Visibility="Collapsed" CornerRadius="99" Background="#1F25F4EE"
                    BorderBrush="#9925F4EE" BorderThickness="1" Padding="7,2" Margin="0,0,6,0">
              <TextBlock x:Name="TxtShield" Text="SHIELD 12s" Foreground="#25F4EE"
                         FontFamily="Segoe UI" FontSize="9.5" FontWeight="Black"/>
            </Border>
            <Button x:Name="BtnEdit" Content="EDIT" Width="40" Height="21" Style="{StaticResource GhostBtn}" Margin="0,0,5,0"/>
            <Button x:Name="BtnClose" Content="✕" Width="22" Height="21" Style="{StaticResource GhostBtn}"/>
          </StackPanel>

          <StackPanel Orientation="Horizontal" VerticalAlignment="Center">
            <Ellipse Width="7" Height="7" Fill="#25F4EE" Margin="0,0,7,0"/>
            <TextBlock Text="DIGGING CHALLENGE" Foreground="#94A3B8" FontFamily="Segoe UI"
                       FontSize="10" FontWeight="Bold"/>
          </StackPanel>
        </DockPanel>

        <!-- Two-Column Premium Stat Hero: DEPTH (Left) + WINS 0 / 5 (Right, Unmissable!) -->
        <Grid Margin="0,10,0,0">
          <Grid.ColumnDefinitions>
            <ColumnDefinition Width="1.25*"/>
            <ColumnDefinition Width="10"/>
            <ColumnDefinition Width="0.95*"/>
          </Grid.ColumnDefinitions>

          <!-- Depth Card -->
          <Border Grid.Column="0" CornerRadius="11" Background="#0F172A" BorderBrush="#1E293B" BorderThickness="1" Padding="11,8">
            <StackPanel>
              <TextBlock Text="DEPTH GOAL" Foreground="#64748B" FontSize="9" FontWeight="Bold"/>
              <StackPanel Orientation="Horizontal" Margin="0,2,0,0" VerticalAlignment="Bottom">
                <TextBlock x:Name="TxtDepth" Text="0m" Foreground="#F8FAFC" FontSize="22" FontWeight="Black"/>
                <TextBlock x:Name="TxtGoal" Text=" / 100m" Foreground="#38BDF8" FontSize="12.5" FontWeight="Bold" VerticalAlignment="Bottom" Margin="2,0,0,3"/>
              </StackPanel>
            </StackPanel>
          </Border>

          <!-- Prominent WINS Card -->
          <Border x:Name="WinCard" Grid.Column="2" CornerRadius="11" Background="#0D1F1A" BorderBrush="#224ADE80" BorderThickness="1" Padding="11,8">
            <StackPanel>
              <TextBlock Text="SERIES WINS" Foreground="#4ADE80" FontSize="9" FontWeight="Bold"/>
              <StackPanel Orientation="Horizontal" Margin="0,2,0,0" VerticalAlignment="Bottom">
                <TextBlock x:Name="TxtWins" Text="0" Foreground="#4ADE80" FontSize="22" FontWeight="Black"/>
                <TextBlock x:Name="TxtWinGoalLbl" Text=" / 5" Foreground="#86EFAC" FontSize="13" FontWeight="Bold" VerticalAlignment="Bottom" Margin="2,0,0,3"/>
              </StackPanel>
            </StackPanel>
          </Border>
        </Grid>

        <!-- Sleek Glowing Progress Bar -->
        <Grid Margin="0,10,0,0" Height="8">
          <Border CornerRadius="4" Background="#162033"/>
          <Border x:Name="BarFill" CornerRadius="4" HorizontalAlignment="Left" Width="0">
            <Border.Background>
              <LinearGradientBrush StartPoint="0,0" EndPoint="1,0">
                <GradientStop Color="#0284C7" Offset="0"/>
                <GradientStop Color="#25F4EE" Offset="0.7"/>
                <GradientStop Color="#4ADE80" Offset="1"/>
              </LinearGradientBrush>
            </Border.Background>
          </Border>
        </Grid>

        <!-- Live Status / 5s Reset Countdown Bar -->
        <Border x:Name="StatusBanner" Margin="0,9,0,0" CornerRadius="8" Background="#0D1321" BorderBrush="#1E293B" BorderThickness="1" Padding="9,5">
          <DockPanel LastChildFill="True">
            <TextBlock x:Name="TxtPct" DockPanel.Dock="Right" Text="0%" Foreground="#38BDF8" FontSize="11" FontWeight="Black"/>
            <TextBlock x:Name="TxtStatus" Text="100m left • Auto-reset in 5s on win" Foreground="#94A3B8"
                       FontSize="10.5" FontWeight="SemiBold" TextTrimming="CharacterEllipsis"/>
          </DockPanel>
        </Border>

        <!-- Collapsible Pro Edit Drawer -->
        <Border x:Name="EditDrawer" Visibility="Collapsed" Margin="0,10,0,0" Padding="10,9"
                CornerRadius="10" Background="#0F172A" BorderBrush="#26344C" BorderThickness="1">
          <StackPanel>
            <DockPanel Margin="0,0,0,7">
              <TextBlock Text="DEPTH GOAL (m)" Foreground="#94A3B8" FontSize="9.5" FontWeight="Bold" VerticalAlignment="Center"/>
              <StackPanel Orientation="Horizontal" HorizontalAlignment="Right">
                <TextBox x:Name="TxtGoalInput" Text="100" Width="54" Height="23" Background="#070B14" Foreground="#F8FAFC"
                         BorderBrush="#334155" BorderThickness="1" FontWeight="Bold" FontSize="11"
                         VerticalContentAlignment="Center" Padding="6,0" Margin="0,0,5,0"/>
                <Button x:Name="BtnSetGoal" Content="Apply" Width="48" Height="23" Style="{StaticResource AccentBtn}" Margin="0,0,4,0"/>
                <Button x:Name="BtnZero" Content="Set 0m" Width="48" Height="23" Style="{StaticResource GhostBtn}"/>
              </StackPanel>
            </DockPanel>

            <DockPanel>
              <TextBlock Text="WIN TARGET" Foreground="#94A3B8" FontSize="9.5" FontWeight="Bold" VerticalAlignment="Center"/>
              <StackPanel Orientation="Horizontal" HorizontalAlignment="Right">
                <TextBox x:Name="TxtWinInput" Text="5" Width="42" Height="23" Background="#070B14" Foreground="#4ADE80"
                         BorderBrush="#334155" BorderThickness="1" FontWeight="Bold" FontSize="11"
                         VerticalContentAlignment="Center" Padding="6,0" Margin="0,0,5,0"/>
                <Button x:Name="BtnSetWin" Content="Set" Width="38" Height="23" Style="{StaticResource AccentBtn}" Margin="0,0,4,0"/>
                <Button x:Name="BtnResetWins" Content="Reset Wins" Width="68" Height="23" Style="{StaticResource GhostBtn}"/>
              </StackPanel>
            </DockPanel>
          </StackPanel>
        </Border>
      </StackPanel>
    </StackPanel>
  </Border>
</Window>
"@

$reader = New-Object System.Xml.XmlNodeReader $xaml
$win = [Windows.Markup.XamlReader]::Load($reader)

$txtDepth      = $win.FindName("TxtDepth")
$txtGoal       = $win.FindName("TxtGoal")
$txtWins       = $win.FindName("TxtWins")
$txtWinGoalLbl = $win.FindName("TxtWinGoalLbl")
$txtPct        = $win.FindName("TxtPct")
$barFill       = $win.FindName("BarFill")
$txtStatus     = $win.FindName("TxtStatus")
$statusBanner  = $win.FindName("StatusBanner")
$badgeShield   = $win.FindName("BadgeShield")
$txtShield     = $win.FindName("TxtShield")
$editDrawer    = $win.FindName("EditDrawer")
$txtGoalInp    = $win.FindName("TxtGoalInput")
$txtWinInp     = $win.FindName("TxtWinInput")
$btnEdit       = $win.FindName("BtnEdit")
$btnClose      = $win.FindName("BtnClose")
$btnSetGoal    = $win.FindName("BtnSetGoal")
$btnZero       = $win.FindName("BtnZero")
$btnSetWin     = $win.FindName("BtnSetWin")
$btnResetWin   = $win.FindName("BtnResetWins")

$script:goal = 100
$script:wins = 0
$script:winTarget = 5
$script:resetDeadline = $null
$script:roundLocked = $false
$script:waitForSurface = $false

$bc = New-Object System.Windows.Media.BrushConverter

$win.Add_MouseLeftButtonDown({
  if ($_.OriginalSource -isnot [System.Windows.Controls.TextBox] -and $_.OriginalSource -isnot [System.Windows.Controls.Button]) {
    try { $win.DragMove() } catch {}
  }
})

$btnClose.Add_Click({ $win.Close() })

$btnEdit.Add_Click({
  if ($editDrawer.Visibility -eq [System.Windows.Visibility]::Visible) {
    $editDrawer.Visibility = [System.Windows.Visibility]::Collapsed
    $btnEdit.Content = "EDIT"
  } else {
    $txtGoalInp.Text = [string]$script:goal
    $txtWinInp.Text  = [string]$script:winTarget
    $editDrawer.Visibility = [System.Windows.Visibility]::Visible
    $btnEdit.Content = "DONE"
  }
})

$btnSetGoal.Add_Click({
  $val = 100
  if ([int]::TryParse($txtGoalInp.Text.Trim(), [ref]$val) -and $val -ge 5) {
    $script:goal = $val
    $script:roundLocked = $false
    $script:waitForSurface = $false
    $script:resetDeadline = $null
    Add-Content -Path $queueFile -Value "dig_goal_$val|Streamer|HUD|1"
    $txtStatus.Text = "Target updated to $($val)m"
    $txtStatus.Foreground = $bc.ConvertFrom("#38BDF8")
  }
})

$btnZero.Add_Click({
  $script:roundLocked = $false
  $script:waitForSurface = $false
  $script:resetDeadline = $null
  Add-Content -Path $queueFile -Value "dig_reset_z|Streamer|HUD|1"
  Set-Content -Path $depthFile -Value "0|$($script:goal)|0"
  $txtStatus.Text = "Surface calibrated to 0m"
  $txtStatus.Foreground = $bc.ConvertFrom("#4ADE80")
})

$btnSetWin.Add_Click({
  $wv = 5
  if ([int]::TryParse($txtWinInp.Text.Trim(), [ref]$wv) -and $wv -ge 1 -and $wv -le 99) {
    $script:winTarget = $wv
    $txtWinGoalLbl.Text = " / $($script:winTarget)"
  }
})

$btnResetWin.Add_Click({
  $script:wins = 0
  $script:roundLocked = $false
  $script:waitForSurface = $false
  $script:resetDeadline = $null
  $txtWins.Text = "0"
  $txtStatus.Text = "Series reset to 0 / $($script:winTarget)"
  $txtStatus.Foreground = $bc.ConvertFrom("#94A3B8")
})

$timer = New-Object System.Windows.Threading.DispatcherTimer
$timer.Interval = [TimeSpan]::FromMilliseconds(250)
$timer.Add_Tick({
  $depth = 0
  $shield = 0
  if (Test-Path $depthFile) {
    try {
      $raw = (Get-Content $depthFile -Raw).Trim()
      $parts = $raw -split "\|"
      if ($parts.Length -ge 1) { $depth = [int]$parts[0] }
      if ($parts.Length -ge 3) { $shield = [int]$parts[2] }
    } catch {}
  }

  $g = [Math]::Max(1, $script:goal)
  $pct = [Math]::Min(100, [Math]::Round(($depth / $g) * 100))
  $left = [Math]::Max(0, $g - $depth)

  $txtDepth.Text      = "$($depth)m"
  $txtGoal.Text       = " / $($g)m"
  $txtWins.Text       = [string]$script:wins
  $txtWinGoalLbl.Text = " / $($script:winTarget)"
  $txtPct.Text        = "$pct%"
  $barFill.Width      = [Math]::Round(328.0 * ($pct / 100.0))

  if ($shield -gt 0) {
    $badgeShield.Visibility = [System.Windows.Visibility]::Visible
    $txtShield.Text = "SHIELD $($shield)s"
  } else {
    $badgeShield.Visibility = [System.Windows.Visibility]::Collapsed
  }

  # Wait until game actually returns near 0m after a reset (prevents double win!)
  if ($script:waitForSurface) {
    if ($depth -lt [Math]::Max(3, [Math]::Floor($g * 0.5))) {
      $script:waitForSurface = $false
      $script:roundLocked = $false
    }
    return
  }

  # Handle active 5-second countdown to reset
  if ($null -ne $script:resetDeadline) {
    $remSec = [Math]::Ceiling(($script:resetDeadline - (Get-Date)).TotalSeconds)
    if ($remSec -gt 0) {
      $txtStatus.Text = "WIN $($script:wins) / $($script:winTarget) • Resetting game in $($remSec)s..."
      $txtStatus.Foreground = $bc.ConvertFrom("#FACC15")
      $statusBanner.BorderBrush = $bc.ConvertFrom("#77FACC15")
      return
    }
    # Countdown finished -> Reset level cleanly & wait for 0m!
    $script:resetDeadline = $null
    $script:waitForSurface = $true
    Set-Content -Path $depthFile -Value "0|$g|0"
    Add-Content -Path $queueFile -Value "dig_round_reset|GOAL|RESET|1"
    $txtStatus.Text = "NEW ROUND • Dig to $($g)m for Win $($script:wins + 1)!"
    $txtStatus.Foreground = $bc.ConvertFrom("#38BDF8")
    $statusBanner.BorderBrush = $bc.ConvertFrom("#1E293B")
    return
  }

  # Detect Goal Reached -> +1 Win + 5s Reset Countdown
  if ($depth -ge $g -and -not $script:roundLocked) {
    $script:roundLocked = $true
    $script:wins = [Math]::Min($script:winTarget, $script:wins + 1)
    $txtWins.Text = [string]$script:wins
    [System.Media.SystemSounds]::Exclamation.Play()

    if ($script:wins -ge $script:winTarget) {
      $txtStatus.Text = "SERIES COMPLETE • $($script:wins) / $($script:winTarget) WINS!"
      $txtStatus.Foreground = $bc.ConvertFrom("#4ADE80")
      $statusBanner.BorderBrush = $bc.ConvertFrom("#884ADE80")
    } else {
      $script:resetDeadline = (Get-Date).AddSeconds(5)
      $txtStatus.Text = "WIN $($script:wins) / $($script:winTarget) • Resetting game in 5s..."
      $txtStatus.Foreground = $bc.ConvertFrom("#FACC15")
      $statusBanner.BorderBrush = $bc.ConvertFrom("#77FACC15")
    }
  } elseif (-not $script:roundLocked) {
    $txtStatus.Text = "$($left)m remaining"
    $txtStatus.Foreground = $bc.ConvertFrom("#94A3B8")
    $statusBanner.BorderBrush = $bc.ConvertFrom("#1E293B")
  }
})
$timer.Start()

$win.ShowDialog() | Out-Null
