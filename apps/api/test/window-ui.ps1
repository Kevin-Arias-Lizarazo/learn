# Uses a window as a screen reader does and tells its pieces as JSON, in ASCII.
# Each step is "press:<name>", "write:<name>:<value>", "key:<as SendKeys writes it>",
# "again:" (leaves the window and comes back), "listen:" (what is announced from there
# on is told as pieces of type live) or "close:", with | between them.
param([string] $Title, [string] $Steps = '')

$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName UIAutomationClient, UIAutomationTypes, UIAutomationClientsideProviders, System.Windows.Forms, System.Web.Extensions
$automation = [System.Windows.Automation.AutomationElement]
# This client does not find by itself the providers that know a button or a field.
[void]$automation::RootElement
[System.Windows.Automation.ClientSettings]::RegisterClientSideProviders(
  [UIAutomationClientsideProviders.UIAutomationClientSideProviders]::ClientSideProviderDescriptionTable)
function Find-Piece($from, [string] $scope, [string] $name) {
  $from.FindFirst($scope, [System.Windows.Automation.PropertyCondition]::new($automation::NameProperty, $name))
}
$window = Find-Piece $automation::RootElement 'Children' $Title
if (-not $window) { throw "There is no window $Title" }
$heard = $null
# A key goes to whatever is in front, and that may not be this window.
function Test-Front { $automation::FocusedElement.Current.ProcessId -eq $window.Current.ProcessId }
foreach ($step in $Steps.Split([char[]]'|', [StringSplitOptions]::RemoveEmptyEntries)) {
  $verb, $name, $value = $step.Split([char[]]':', 3)
  if ($verb -eq 'press') {
    (Find-Piece $window 'Descendants' $name).GetCurrentPattern([System.Windows.Automation.InvokePattern]::Pattern).Invoke()
  } elseif ($verb -eq 'write') {
    $isField = [System.Windows.Automation.PropertyCondition]::new($automation::ControlTypeProperty, [System.Windows.Automation.ControlType]::Edit)
    $field = @($window.FindAll('Descendants', $isField)).Where({ $_.Current.Name -eq $name })[0]
    $field.GetCurrentPattern([System.Windows.Automation.ValuePattern]::Pattern).SetValue($value)
  } elseif ($verb -eq 'key') {
    if (-not (Test-Front)) { $window.SetFocus(); [Threading.Thread]::Sleep(200) }
    if (-not (Test-Front)) { throw 'The window is not in front' }
    [System.Windows.Forms.SendKeys]::SendWait($name)
  } elseif ($verb -eq 'again') {
    # Keys that Windows takes for itself: to the window behind and back.
    [System.Windows.Forms.SendKeys]::SendWait('%{ESC}')
    [Threading.Thread]::Sleep(400)
    if (Test-Front) { throw 'The window did not leave the front' }
    [System.Windows.Forms.SendKeys]::SendWait('%+{ESC}')
  } elseif ($verb -eq 'listen') {
    # A block of PowerShell cannot answer from the thread that tells the events.
    Add-Type -ReferencedAssemblies UIAutomationClient, UIAutomationTypes, WindowsBase -TypeDefinition '
      using System.Collections.Concurrent; using System.Windows.Automation;
      public static class Announced {
        public static ConcurrentQueue<string> Names = new ConcurrentQueue<string>();
        public static void Listen(AutomationElement from) {
          Automation.AddAutomationEventHandler(AutomationElementIdentifiers.LiveRegionChangedEvent, from, TreeScope.Subtree,
            (sender, e) => Names.Enqueue(((AutomationElement)sender).Current.Name));
        }
      }'
    [Announced]::Listen($window)
    $heard = [Announced]::Names
  } else {
    $window.GetCurrentPattern([System.Windows.Automation.WindowPattern]::Pattern).Close()
    '[]'
    exit 0
  }
  [Threading.Thread]::Sleep(300)
}
$pieces = [Collections.Generic.List[object]]::new()
foreach ($one in $window.FindAll('Descendants', [System.Windows.Automation.Condition]::TrueCondition)) {
  $value = $null
  $pattern = $null
  if ($one.TryGetCurrentPattern([System.Windows.Automation.ValuePattern]::Pattern, [ref]$pattern)) { $value = $pattern.Current.Value }
  $pieces.Add(@{ id = $one.Current.AutomationId; name = $one.Current.Name; type = $one.Current.ControlType.ProgrammaticName; value = $value })
}
if ($heard) { foreach ($name in $heard.ToArray()) { $pieces.Add(@{ id = $name; name = $name; type = 'live'; value = $null }) } }
$json = [System.Web.Script.Serialization.JavaScriptSerializer]::new().Serialize($pieces.ToArray())
[regex]::Replace($json, '[^\x20-\x7e]', { '\u{0:x4}' -f [int][char]$args[0].Value })
