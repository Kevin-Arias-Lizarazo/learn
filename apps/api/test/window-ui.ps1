# Uses a window as a screen reader does and tells its pieces as JSON, in ASCII.
# Each step is "press:<name>", "write:<name>:<value>" or "close:", with | between them.
param([string] $Title, [string] $Steps = '')

$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName UIAutomationClient, UIAutomationTypes, UIAutomationClientsideProviders, System.Web.Extensions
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
foreach ($step in $Steps.Split([char[]]'|', [StringSplitOptions]::RemoveEmptyEntries)) {
  $verb, $name, $value = $step.Split([char[]]':', 3)
  if ($verb -eq 'press') {
    (Find-Piece $window 'Descendants' $name).GetCurrentPattern([System.Windows.Automation.InvokePattern]::Pattern).Invoke()
  } elseif ($verb -eq 'write') {
    $isField = [System.Windows.Automation.PropertyCondition]::new($automation::ControlTypeProperty, [System.Windows.Automation.ControlType]::Edit)
    $field = @($window.FindAll('Descendants', $isField)).Where({ $_.Current.Name -eq $name })[0]
    $field.GetCurrentPattern([System.Windows.Automation.ValuePattern]::Pattern).SetValue($value)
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
$json = [System.Web.Script.Serialization.JavaScriptSerializer]::new().Serialize($pieces.ToArray())
[regex]::Replace($json, '[^\x20-\x7e]', { '\u{0:x4}' -f [int][char]$args[0].Value })
