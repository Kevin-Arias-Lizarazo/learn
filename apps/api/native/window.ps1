using namespace System.Collections.Generic
using namespace System.Drawing
using namespace System.Drawing.Drawing2D
using namespace System.Windows.Forms

# The window of a program, with real pieces of Windows. src/native-window.ts starts it
# and explains the lines of JSON that both sides write.
#
# What the learner wrote is only data in those lines: here it is given to properties
# that show text and to nothing else. It is never run, formatted, used as a path or
# saved, and there is no other way in.
#
# This file has to stay in ASCII: Windows PowerShell reads it with the codes of each
# computer. It uses no cmdlet of a module: it opens faster and nothing can replace them.
# Texts are compared with [string]::Equals: -eq ignores capitals and joined emoji.
param([double] $Scale = 0, [switch] $Quiet)

$ErrorActionPreference = 'Stop'
foreach ($name in 'System.Drawing', 'System.Windows.Forms', 'System.Web.Extensions') {
  [void][Reflection.Assembly]::LoadWithPartialName($name)
}
# What screen readers know of each piece, as in the programs of today.
foreach ($part in '', '.2', '.3', '.4') { [AppContext]::SetSwitch("Switch.UseLegacyAccessibilityFeatures$part", $false) }
try {
  # Sharp at any scale. Declaring the function here would need a compiler.
  $native = [Form].Assembly.GetType('System.Windows.Forms.SafeNativeMethods')
  [void]$native.GetMethod('SetProcessDPIAware', [Reflection.BindingFlags]'Static, Public, NonPublic').Invoke($null, @())
} catch { }
[Application]::EnableVisualStyles()
[Application]::SetCompatibleTextRenderingDefault($false)
# A mistake here ends the program, which the other side tells, instead of showing a dialog.
[Application]::SetUnhandledExceptionMode('ThrowException')

if ($Scale -le 0) {
  $screen = [Graphics]::FromHwnd([IntPtr]::Zero)
  $Scale = $screen.DpiX / 96
  $screen.Dispose()
}

# --- Look: the same measures and colours of scripts/playground ---

$paint = @{
  rojo     = '#d92d3a', '#ffffff', '#b71c28'
  naranja  = '#f58220', '#1b1300', '#a14a00'
  amarillo = '#f7c600', '#1b1300', '#7a5c00'
  verde    = '#1b8a3f', '#ffffff', '#146c31'
  celeste  = '#4cc3f0', '#04222e', '#0b6686'
  azul     = '#2456d6', '#ffffff', '#2456d6'
  violeta  = '#7a3fd0', '#ffffff', '#7a3fd0'
  rosa     = '#f58ab8', '#33071a', '#a82763'
  gris     = '#9aa3b5', '#0d1326', '#5a6376'
  negro    = '#0d1326', '#ffffff', '#0d1326'
  blanco   = '#ffffff', '#0d1326', '#ffffff'
}
$paint['marr' + [char]0xF3 + 'n'] = '#7a4a25', '#ffffff', '#7a4a25'
$PAD = 16
$GAP = 12
$TREMBLE = 4
$MAX_SIDE = 4000
$MAX_WAITING = 50
$MAX_SILENCE = 15

function Get-Colour([string] $name, [int] $part) {
  if ($name -and $paint.ContainsKey($name)) { [ColorTranslator]::FromHtml($paint[$name][$part]) } else { [Color]::Empty }
}
function ConvertTo-Pixels([double] $size) { [int][Math]::Round($size * $Scale) }
function ConvertFrom-Pixels([double] $size) { [Math]::Round($size / $Scale, 2) }

# The font of the system, half as big again: the size of a page, not of a menu.
$system = [SystemFonts]::MessageBoxFont
$letter = $system.SizeInPoints * 2 * $Scale
function New-LetterFont([double] $times) { [Font]::new($system.FontFamily, [single]($letter * $times), [FontStyle]::Regular, [GraphicsUnit]::Pixel) }
$fonts = @{ texto = New-LetterFont 1; dibujo = New-LetterFont (64 / 18); small = New-LetterFont 0.84 }

# --- What goes out ---

$utf8 = [Text.UTF8Encoding]::new($false)
$json = [System.Web.Script.Serialization.JavaScriptSerializer]::new()
$json.MaxJsonLength = [int]::MaxValue
$in = [IO.StreamReader]::new([Console]::OpenStandardInput(), $utf8)
$out = [IO.StreamWriter]::new([Console]::OpenStandardOutput(), $utf8)

$pieces = [Dictionary[string, object]]::new([StringComparer]::Ordinal)
$order = @()
$arrangement = ''
$own = ''
$sentEvents = 0
$seenEvents = 0
$silence = 0
$press = $null
$isInside = $false
$over = ''
$isWriting = $false

function Send-Line([hashtable] $message) {
  $out.Write($json.Serialize($message) + "`n")
  $out.Flush()
}
function Add-Sizes([hashtable] $message) {
  $area = Get-AreaSize
  $message.area = @((ConvertFrom-Pixels $area.Width), (ConvertFrom-Pixels $area.Height))
  $message.places = [object[]]@(foreach ($one in $order) { if ($one.Place) { , $one.Place } })
  $message
}
# What is written is never lost; the rest is when the program is far behind.
function Send-Event([hashtable] $message) {
  if ($sentEvents - $seenEvents -ge $MAX_WAITING -and $message.type -ne 'write') { return }
  $script:sentEvents += 1
  $message.n = $sentEvents
  Send-Line $message
}
# Positions count from the corner of the window or, in a Lienzo, from its own.
function Send-Point([string] $type, [string] $id, [Point] $screen) {
  $one = $pieces[$id]
  if ($one -and $one.View.type -eq 'lienzo') { $at = $one.Control.PointToClient($screen) }
  else {
    $at = $area.PointToClient($screen)
    $at.Offset(-$area.AutoScrollPosition.X, -$area.AutoScrollPosition.Y)
  }
  Send-Event @{ type = $type; piece = $id; x = (ConvertFrom-Pixels $at.X); y = (ConvertFrom-Pixels $at.Y) }
}

# --- What happens; Tag has the piece, or nothing in the window itself ---

function Get-Id($control) { if ($control.Tag) { [string]$control.Tag.Id } else { $own } }

$onEnter = {
  $id = Get-Id $this
  if (-not $isInside) {
    $script:isInside = $true
    Send-Point 'near' $own ([Control]::MousePosition)
  }
  # The parts of a Campo are one piece.
  if ([string]::Equals($id, $over)) { return }
  $script:over = $id
  if ($this.Tag) { Send-Point 'near' $id ([Control]::MousePosition) }
}
$onLeave = {
  if ($area.ClientRectangle.Contains($area.PointToClient([Control]::MousePosition))) { return }
  $script:isInside = $false
  $script:over = ''
}
$onDown = {
  if ($_.Button -ne 'Left') { return }
  $id = Get-Id $this
  $at = $this.PointToScreen($_.Location)
  $script:press = @{ Id = $id; At = $at; Moved = $false }
  # A canvas answers when it is pressed, so a line starts where the finger is.
  if ($this -is [PictureBox]) { Send-Point 'touch' $id $at }
  # Keys are for the program again when the field is left; its label also enters it.
  if ($this.Tag.Box) { [void]$this.Tag.Box.Focus() } elseif ($this -isnot [Button]) { $form.ActiveControl = $null }
}
$onMove = {
  if (-not $press -or $_.Button -ne 'Left') { return }
  $at = $this.PointToScreen($_.Location)
  $far = [Math]::Max([Math]::Abs($at.X - $press.At.X), [Math]::Abs($at.Y - $press.At.Y))
  if (-not $press.Moved -and $this -isnot [PictureBox] -and $far -le (ConvertTo-Pixels $TREMBLE)) { return }
  $press.Moved = $true
  Send-Point 'drag' $press.Id $at
}
$onUp = {
  $was = $press
  $script:press = $null
  if (-not $was -or $was.Moved -or $this -is [Button] -or $this -is [PictureBox]) { return }
  if ($this.Tag.Box -and $this -ne $this.Tag.Box -and $this -ne $this.Tag.Frame) { return }
  if ($this.ClientRectangle.Contains($_.Location)) { Send-Point 'touch' $was.Id ($this.PointToScreen($_.Location)) }
}
$onClick = {
  if ($_ -is [MouseEventArgs]) {
    if ($press -and $press.Moved) { return }
    $at = $_.Location
  } else { $at = [Point]::new($this.Width / 2, $this.Height / 2) }
  Send-Point 'touch' $this.Tag.Id ($this.PointToScreen($at))
}
$onWrite = {
  $one = $this.Tag
  $one.Value = $this.Text
  if ($isWriting) { return }
  Send-Event @{ type = 'write'; piece = [string]$one.Id; value = [string]$this.Text }
  $one.Written = $sentEvents
}
$onPaint = {
  $canvas = $_.Graphics
  $line = [Pen]::new([ColorTranslator]::FromHtml('#7f8dbd'))
  $canvas.DrawRectangle($line, 0, 0, $this.Width - 1, $this.Height - 1)
  $line.Dispose()
  $canvas.SmoothingMode = 'AntiAlias'
  $canvas.ScaleTransform($Scale, $Scale)
  foreach ($layer in $this.Tag.Layers) { $canvas.DrawPath($layer.Pen, $layer.Path) }
}

# A drawing takes the room of its characters, as in a page; a Label adds some around.
$drawing = [TextFormatFlags]'NoPrefix, NoPadding, WordBreak'
$trim = $fonts.dibujo.Height - [int][Math]::Round(70 * $Scale)
$onDraw = {
  # An emoji hangs lower than a letter: a bit higher, both are seen whole.
  $place = [Rectangle]::new(0, -[Math]::Floor($trim / 2) - (ConvertTo-Pixels 5), $this.Width, $this.Height + 2 * $trim)
  [TextRenderer]::DrawText($_.Graphics, $this.Tag.Drawn, $this.Font, $place, $this.ForeColor, $drawing)
}
# The border of a field, thicker while it is written.
$onFrame = {
  $colour = Get-Colour $this.Tag.View.colour 0
  if ($colour.IsEmpty) { $colour = if ($this.Tag.Box.Focused) { [SystemColors]::Highlight } else { [ColorTranslator]::FromHtml('#7f8dbd') } }
  $side = ConvertTo-Pixels $(if ($this.Tag.Box.Focused) { 3 } else { 2 })
  [ControlPaint]::DrawBorder($_.Graphics, $this.ClientRectangle, $colour, $side, 'Solid', $colour, $side, 'Solid', $colour, $side, 'Solid', $colour, $side, 'Solid')
}
$onFocus = { $this.Parent.Invalidate() }

$keys = @{
  Up = 'flecha_arriba'; Down = 'flecha_abajo'; Left = 'flecha_izquierda'; Right = 'flecha_derecha'
  Space = 'espacio'; Return = 'enter'; Escape = 'escape'; Back = 'borrar'
}
$onPreview = {
  if ($_.Control -or $_.Alt -or $this -is [TextBox]) { return }
  $key = [string]$_.KeyCode
  # Windows takes these to go from one piece to another.
  if ($key -in 'Up', 'Down', 'Left', 'Right') { $_.IsInputKey = $true }
  # And this one to press the button, without telling the window.
  if ($key -eq 'Return' -and $this -is [Button]) { Send-Event @{ type = 'key'; key = 'enter' } }
}
$onKey = {
  $name = $keys[[string]$_.KeyCode]
  if (-not $name -or $_.Control -or $_.Alt) { return }
  # What is written in a field is for the field.
  if ($form.ActiveControl -is [TextBox]) {
    if ($name -notin 'enter', 'escape') { return }
    $_.SuppressKeyPress = $true
  }
  Send-Event @{ type = 'key'; key = $name }
}
$onLetter = {
  if ($form.ActiveControl -is [TextBox] -or -not [char]::IsLetterOrDigit($_.KeyChar)) { return }
  Send-Event @{ type = 'key'; key = [string]$_.KeyChar }
}

# --- The window ---

$smooth = [Control].GetProperty('DoubleBuffered', [Reflection.BindingFlags]'Instance, NonPublic')
$form = [Form]::new()
$form.AutoScaleMode = 'None'
$form.KeyPreview = $true
$form.Font = $fonts.texto
$work = [Screen]::PrimaryScreen.WorkingArea
$form.ClientSize = [Size]::new([Math]::Min((ConvertTo-Pixels 480), $work.Width * 0.9), [Math]::Min((ConvertTo-Pixels 440), $work.Height * 0.8))
$form.StartPosition = 'CenterScreen'
if ($Quiet) {
  $form.StartPosition = 'Manual'
  $form.Location = [Point]::new($work.Right - $form.Width, $work.Bottom - $form.Height)
}
$area = [Panel]::new()
$area.Dock = 'Fill'
$area.AutoScroll = $true
$area.AutoScrollMargin = [Size]::new(0, (ConvertTo-Pixels $PAD))
$smooth.SetValue($area, $true)
$area.add_MouseEnter($onEnter)
$area.add_MouseLeave($onLeave)
$area.add_MouseDown($onDown)
$area.add_MouseMove($onMove)
$area.add_MouseUp($onUp)
$strip = [Label]::new()
$strip.Dock = 'Bottom'
$strip.Visible = $false
$strip.UseMnemonic = $false
$strip.Font = $fonts.small
$strip.Padding = [Padding]::new((ConvertTo-Pixels 12))
$strip.BackColor = Get-Colour 'rojo' 2
$strip.ForeColor = Get-Colour 'rojo' 1
$form.Controls.Add($area)
$form.Controls.Add($strip)
$form.add_PreviewKeyDown($onPreview)
$form.add_KeyDown($onKey)
$form.add_KeyPress($onLetter)

# The place of the scroll bar is always kept, so its coming and going moves nothing.
function Get-AreaSize { [Size]::new([Math]::Max(0, $area.Width - [SystemInformation]::VerticalScrollBarWidth), $area.Height) }

# What a screen reader says without being there; an older .NET does not know how.
function Set-Live([Label] $label, [string] $how) { try { $label.LiveSetting = $how } catch { } }
function Send-Notice([Label] $label) { try { [void]$label.AccessibilityObject.RaiseLiveRegionChanged() } catch { } }

function New-Piece($view) {
  $one = @{ Id = [string]$view.id; View = $null; Layers = [List[object]]::new(); Marks = ''; Value = ''; Written = 0; Place = $null; Box = $null; Shown = $false }
  switch ($view.type) {
    'boton' {
      $control = [Button]::new()
      $control.UseMnemonic = $false
      # Otherwise it only grows: the size it has would be the least it asks for.
      $control.AutoSizeMode = 'GrowAndShrink'
      $control.add_Click($onClick)
    }
    'campo' {
      $control = [Panel]::new()
      $one.Caption = [Label]::new()
      $one.Caption.UseMnemonic = $false
      $one.Caption.Font = $fonts.small
      $one.Frame = [Panel]::new()
      $one.Frame.BackColor = [SystemColors]::Window
      $one.Frame.Cursor = [Cursors]::IBeam
      $one.Frame.add_Paint($onFrame)
      $smooth.SetValue($one.Frame, $true)
      $one.Box = [TextBox]::new()
      $one.Box.BorderStyle = 'None'
      $one.Box.add_GotFocus($onFocus)
      $one.Box.add_LostFocus($onFocus)
      $one.Box.MaxLength = 2000
      $one.Box.add_TextChanged($onWrite)
      $one.Frame.Controls.Add($one.Box)
      $control.Controls.Add($one.Caption)
      $control.Controls.Add($one.Frame)
    }
    'lienzo' {
      $control = [PictureBox]::new()
      $control.AccessibleRole = 'Graphic'
      $control.Cursor = [Cursors]::Cross
      $control.add_Paint($onPaint)
    }
    default {
      $control = [Label]::new()
      $control.UseMnemonic = $false
      if ($view.type -eq 'dibujo') {
        $control.Font = $fonts.dibujo
        $control.add_Paint($onDraw)
      } else { Set-Live $control 'Polite' }
    }
  }
  if ($one.Box) { $one.Box.Name = $one.Id } else { $control.Name = $one.Id }
  foreach ($part in $control, $one.Caption, $one.Frame, $one.Box) {
    if (-not $part) { continue }
    $part.Tag = $one
    $part.add_MouseEnter($onEnter)
    $part.add_MouseLeave($onLeave)
    $part.add_MouseDown($onDown)
    $part.add_MouseMove($onMove)
    $part.add_MouseUp($onUp)
    $part.add_PreviewKeyDown($onPreview)
  }
  $one.Control = $control
  $one
}

function Remove-Piece($one) {
  [void]$pieces.Remove($one.Id)
  $area.Controls.Remove($one.Control)
  $one.Control.Dispose()
  Clear-Layers $one
}
function Clear-Layers($one) {
  foreach ($layer in $one.Layers) { $layer.Path.Dispose(); $layer.Pen.Dispose() }
  $one.Layers.Clear()
}

# Only what is new is drawn, unless something was erased.
function Set-Marks($one, [string] $marks) {
  if ([string]::Equals($marks, $one.Marks)) { return }
  $new = $marks
  if ($marks.StartsWith($one.Marks, [StringComparison]::Ordinal)) { $new = $marks.Substring($one.Marks.Length) } else { Clear-Layers $one }
  $one.Marks = $marks
  $colour = ''
  if ($one.Layers.Count) {
    $colour = $one.Layers[$one.Layers.Count - 1].Colour
    $path = $one.Layers[$one.Layers.Count - 1].Path
  }
  foreach ($mark in $new.Split(';')) {
    if (-not $mark) { continue }
    $x, $y, $x2, $y2, $next = $mark.Split(' ')
    if (-not [string]::Equals($next, $colour)) {
      $colour = $next
      $path = [GraphicsPath]::new()
      $pen = [Pen]::new((Get-Colour $colour 0), 4)
      $pen.StartCap = 'Round'
      $pen.EndCap = 'Round'
      $one.Layers.Add(@{ Colour = $colour; Path = $path; Pen = $pen })
    }
    $path.StartFigure()
    # A line without length is not drawn: a dot is a very short one.
    if ($x -eq $x2 -and $y -eq $y2) { $x2 = [single]$x + 0.1 }
    $path.AddLine([single]$x, [single]$y, [single]$x2, [single]$y2)
  }
  $one.Control.Invalidate()
}

function Update-Piece($one, $view) {
  $before = $one.View
  $one.View = $view
  $control = $one.Control
  if (-not $before -or -not [string]::Equals($before.text, $view.text)) {
    # A part without a name would be read with the text before it.
    foreach ($part in $control, $one.Box) {
      if ($part) { $part.AccessibleName = if ($view.text -or $view.type -ne 'lienzo') { [string]$view.text } else { 'Lienzo' } }
    }
  }
  if (-not $before -or -not [string]::Equals($before.colour, $view.colour)) {
    $colour = [string]$view.colour
    $fill = Get-Colour $colour 0
    switch ($view.type) {
      'boton' {
        $control.FlatStyle = if ($colour) { 'Flat' } else { 'Standard' }
        $control.BackColor = $fill
        $control.ForeColor = if ($colour) { Get-Colour $colour 1 } else { [SystemColors]::ControlText }
        if ($colour) { $control.FlatAppearance.BorderColor = [ControlPaint]::Dark($fill) } else { $control.UseVisualStyleBackColor = $true }
      }
      'campo' { $one.Frame.Invalidate() }
      'lienzo' { $control.BackColor = if ($colour) { $fill } else { [Color]::White } }
      default {
        $control.ForeColor = Get-Colour $colour $(if ($view.type -eq 'texto') { 2 } else { 0 })
        # White over a clear window would not be seen.
        $control.BackColor = if ($colour -eq 'blanco') { Get-Colour 'negro' 0 } else { [Color]::Empty }
      }
    }
  }
  if ($view.type -eq 'lienzo') { Set-Marks $one $view.marks }
  # What was written after this view was made is newer than it. The same text is left alone, with its cursor.
  if ($one.Box -and $one.Written -le $seenEvents -and -not [string]::Equals($one.Value, $view.value)) {
    $box = $one.Box
    $at = $box.SelectionStart
    $isAtEnd = $at -ge $box.TextLength
    $script:isWriting = $true
    $box.Text = [string]$view.value
    $script:isWriting = $false
    $one.Value = [string]$view.value
    $box.SelectionStart = if ($isAtEnd) { $box.TextLength } else { $at }
  }
}

# Only with something to draw on it obeys NoPadding.
$ruler = [Graphics]::FromHwnd([IntPtr]::Zero)
# Windows cuts a word that does not fit in its line: it is divided here. Only one
# measure for each character that is different, however long the word is.
$endless = [Size]::new([int]::MaxValue, [int]::MaxValue)
$bare = [TextFormatFlags]'NoPrefix, SingleLine, NoPadding'
$widths = @{}
function Split-Words([string] $text, [Font] $font, [int] $width) {
  if (-not $widths[$font]) { $widths[$font] = [Dictionary[string, int]]::new([StringComparer]::Ordinal) }
  $known = $widths[$font]
  $divided = [Text.StringBuilder]::new()
  foreach ($word in [regex]::Split($text, '(\s+)')) {
    if ($word.Length -lt 2 -or [TextRenderer]::MeasureText($ruler, $word, $font, $endless, $bare).Width -le $width) {
      [void]$divided.Append($word)
      continue
    }
    $starts = [Globalization.StringInfo]::ParseCombiningCharacters($word)
    $used = 0
    for ($at = 0; $at -lt $starts.Length; $at += 1) {
      $end = if ($at + 1 -lt $starts.Length) { $starts[$at + 1] } else { $word.Length }
      $letter = $word.Substring($starts[$at], $end - $starts[$at])
      if (-not $known.ContainsKey($letter)) { $known[$letter] = [TextRenderer]::MeasureText($ruler, $letter, $font, $endless, $bare).Width }
      if ($used -gt 0 -and $used + $known[$letter] -gt $width) {
        [void]$divided.Append("`n")
        $used = 0
      }
      [void]$divided.Append($letter)
      $used += $known[$letter]
    }
  }
  $divided.ToString()
}

# Puts the text of a control and gives the size it needs; measuring again only when something changed.
function Measure-Text($one, [Control] $control, [int] $width) {
  $text = [string]$one.View.text
  $known = $one.Measured
  if ($known -and $known.Width -eq $width -and [string]::Equals($known.Text, $text)) { return $known.Size }
  if ($one.View.type -eq 'dibujo') {
    $one.Drawn = Split-Words $text $control.Font $width
    $size = [TextRenderer]::MeasureText($ruler, $one.Drawn, $control.Font, [Size]::new($width, [int]::MaxValue), $drawing)
    $size.Height -= $trim
    $control.Invalidate()
  } else {
    # Windows leaves some room at the sides of a text.
    $edge = if ($control -is [Button]) { ConvertTo-Pixels 28 } else { [Math]::Ceiling($control.Font.Size * 0.6) }
    $shown = Split-Words $text $control.Font ([Math]::Max(1, $width - $edge))
    if (-not [string]::Equals($control.Text, $shown)) { $control.Text = $shown }
    $size = $control.GetPreferredSize([Size]::new($width, 0))
  }
  $one.Measured = @{ Width = $width; Text = $text; Size = $size }
  $one.Measured.Size
}

function Set-Layout {
  $area.SuspendLayout()
  $full = Get-AreaSize
  $scroll = $area.AutoScrollPosition
  $below = ConvertTo-Pixels $PAD
  foreach ($one in $order) {
    $view = $one.View
    $one.Place = $null
    if ($view.hidden) { continue }
    $control = $one.Control
    $isMoved = $null -ne $view.x
    $most = $full.Width
    if (-not $isMoved) { $most -= 2 * (ConvertTo-Pixels $PAD) }
    $most = [Math]::Max($most, 1)
    $room = $most
    if ($isMoved) { $room = [Math]::Max($full.Width - (ConvertTo-Pixels $view.x), [Math]::Min($most, (ConvertTo-Pixels 120))) }
    $room = [Math]::Min($room, $most)
    if ($null -ne $view.width) { $room = [Math]::Min($most, (ConvertTo-Pixels $view.width)) }
    switch ($view.type) {
      'campo' {
        if ($null -eq $view.width) { $room = [Math]::Min($room, (ConvertTo-Pixels 320)) }
        $line = ConvertTo-Pixels 12
        $tall = ConvertTo-Pixels 48
        $top = 0
        if ($view.text) {
          $top = [Math]::Max((Measure-Text $one $one.Caption $room).Height, (ConvertTo-Pixels 23))
          $one.Caption.SetBounds(0, 0, $room, $top)
          $top += ConvertTo-Pixels 4
        }
        $one.Caption.Visible = [bool]$view.text
        $one.Box.SetBounds($line, ($tall - $one.Box.Height) / 2, [Math]::Max(1, $room - 2 * $line), 0, 'Location, Width')
        $size = [Size]::new($room, $top + $tall)
        if ($one.Frame.Width -ne $room) { $one.Frame.Invalidate() }
        $one.Frame.SetBounds(0, $top, $room, $tall)
      }
      'lienzo' { $size = [Size]::new($room, (ConvertTo-Pixels 240)) }
      default {
        $size = Measure-Text $one $control $room
        if ($view.type -eq 'boton') {
          $size.Width = [Math]::Max($size.Width + (ConvertTo-Pixels 20), (ConvertTo-Pixels 120))
          $size.Height = [Math]::Max($size.Height + (ConvertTo-Pixels 8), (ConvertTo-Pixels 48))
        }
        $size.Width = [Math]::Min($size.Width, $room)
        if ($null -ne $view.width) { $size.Width = $room }
      }
    }
    if ($null -ne $view.height) { $size.Height = ConvertTo-Pixels $view.height }
    # Windows keeps a picture of each piece while it draws it.
    $size.Height = [Math]::Min($size.Height, $MAX_SIDE)
    $size.Width = [Math]::Min($size.Width, $MAX_SIDE)
    if ($isMoved) { $at = [Point]::new((ConvertTo-Pixels $view.x), (ConvertTo-Pixels $view.y)) }
    else {
      $at = [Point]::new((ConvertTo-Pixels $PAD), $below)
      $below += $size.Height + (ConvertTo-Pixels $GAP)
    }
    $one.Place = [object[]]@($one.Id, (ConvertFrom-Pixels $at.X), (ConvertFrom-Pixels $at.Y), (ConvertFrom-Pixels $size.Width), (ConvertFrom-Pixels $size.Height))
    $at.Offset($scroll)
    $bounds = [Rectangle]::new($at, $size)
    if ($control.Bounds -ne $bounds) {
      $control.Bounds = $bounds
      if ($view.type -eq 'lienzo') { $control.Invalidate() }
    }
  }
  # Last, so nothing is seen where it was before.
  foreach ($one in $order) {
    if ($one.Shown -ne -not $one.View.hidden) {
      $one.Shown = -not $one.View.hidden
      $one.Control.Visible = $one.Shown
    }
  }
  $area.ResumeLayout($true)
}

function Update-Window($view, [string] $problem) {
  $script:own = [string]$view.id
  if (-not [string]::Equals($form.Text, $view.title)) { $form.Text = [string]$view.title }
  $area.BackColor = if ($view.colour) { Get-Colour $view.colour 0 } else { [SystemColors]::Window }
  $area.ForeColor = if ($view.colour) { Get-Colour $view.colour 1 } else { [SystemColors]::WindowText }

  $focused = $form.ActiveControl
  $news = [List[object]]::new()
  $area.SuspendLayout()
  $asked = [HashSet[string]]::new([StringComparer]::Ordinal)
  foreach ($piece in $view.pieces) { [void]$asked.Add($piece.id) }
  foreach ($one in $order) { if (-not $asked.Contains($one.Id)) { Remove-Piece $one } }
  $script:order = @(foreach ($piece in $view.pieces) {
    $one = $pieces[$piece.id]
    if (-not $one) {
      $one = New-Piece $piece
      $one.Control.Visible = $false
      $pieces[$one.Id] = $one
      $area.Controls.Add($one.Control)
    }
    if ($piece.type -eq 'texto' -and -not $piece.hidden -and $one.View -and -not [string]::Equals($one.View.text, $piece.text)) { $news.Add($one.Control) }
    Update-Piece $one $piece
    $one
  })
  # Those that were moved go over the others, the last one over all. The others never
  # touch, so they follow the order in which a screen reader reads: from the front.
  $layers = @($order.Where({ $null -eq $_.View.x }))
  [array]::Reverse($layers)
  $layers += @($order.Where({ $null -ne $_.View.x }))
  $now = [string]::Join("`n", @(foreach ($one in $layers) { $one.Id }))
  if (-not [string]::Equals($now, $arrangement)) {
    $script:arrangement = $now
    foreach ($one in $layers) { $one.Control.BringToFront() }
    $tab = 0
    foreach ($one in $order) { $one.Control.TabIndex = ($tab += 1) }
  }
  if ($problem -and -not $strip.Visible) {
    $strip.Text = $problem
    $strip.Height = $strip.GetPreferredSize([Size]::new($form.ClientSize.Width, 0)).Height
    $strip.AccessibleName = $problem
    Set-Live $strip 'Assertive'
    $strip.Visible = $true
    $news.Add($strip)
  }
  $area.ResumeLayout($false)
  Set-Layout
  if ($form.Visible) {
    # Windows gives the keys of a piece that goes away to another one, which nobody chose.
    $now = $form.ActiveControl
    if ($now -and ($now -ne $focused -or -not $now.Visible)) { $form.ActiveControl = $null }
    foreach ($label in $news) { Send-Notice $label }
    return
  }
  # A program that starts without a console starts hidden, and Windows does the same to the first window it shows.
  $form.Show()
  if ($Quiet) {
    # SW_SHOWNA: seen without taking the keyboard from whoever is using the computer.
    $show = $native.GetMethod('ShowWindow', [Reflection.BindingFlags]'Static, Public, NonPublic')
    [void]$show.Invoke($null, @([Runtime.InteropServices.HandleRef]::new($form, $form.Handle), 8))
    $form.ActiveControl = $null
    return
  }
  $form.Hide()
  $form.Show()
  # Windows may not let it come over the browser that asked for it: this does.
  $form.TopMost = $true
  $form.TopMost = $false
  $form.Activate()
  $form.ActiveControl = $null
}

function Receive-Line([string] $text) {
  try { $message = $json.DeserializeObject($text) } catch { $message = $null }
  $answer = @{ type = 'drawn' }
  if ($message -is [Dictionary[string, object]]) {
    if ($message.seen -is [int]) { $script:seenEvents = $message.seen }
    if ($message.view) {
      Update-Window $message.view $message.error
      $answer = Add-Sizes $answer
    }
  }
  Send-Line $answer
}

$area.add_SizeChanged({
  $size = Get-AreaSize
  if ($size -eq $told -or -not $form.Visible -or $form.WindowState -eq 'Minimized') { return }
  $script:told = $size
  Set-Layout
  Send-Event (Add-Sizes @{ type = 'resize' })
})
# Windows gives the focus to the first piece each time it shows a window. Here, as in
# a page, the keys are for the program until a piece is chosen.
$isChosen = $false
$form.add_Deactivate({ $script:isChosen = $null -ne $form.ActiveControl })
$form.add_Activated({ if (-not $isChosen) { $form.ActiveControl = $null } })
$form.add_FormClosed({
  # When the other side is gone nobody has to know.
  try { Send-Line @{ type = 'closed' } } catch { }
  [Application]::ExitThread()
})

$line = $in.ReadLineAsync()
$reader = [Timer]::new()
$reader.Interval = 10
$reader.add_Tick({
  while ($line.IsCompleted) {
    # Without more lines, whoever opened the window is gone.
    if ($line.IsFaulted -or $null -eq $line.Result) {
      $reader.Stop()
      $form.Close()
      [Application]::ExitThread()
      return
    }
    $text = $line.Result
    $script:line = $in.ReadLineAsync()
    $script:silence = 0
    Receive-Line $text
  }
})
# Counted and not measured: a computer that wakes up has not been in silence.
$second = [Timer]::new()
$second.Interval = 1000
$second.add_Tick({
  $script:silence += 1
  if ($silence -ge $MAX_SILENCE) {
    $second.Stop()
    Send-Line @{ type = 'closed'; silent = $true }
    [Environment]::Exit(0)
  }
  Send-Event @{ type = 'second' }
})

$told = Get-AreaSize
Send-Line (Add-Sizes @{ type = 'ready' })
$reader.Start()
$second.Start()
[Application]::Run()
[Environment]::Exit(0)
