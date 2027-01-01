"use client";
import * as React from "react";
import { Bell, CreditCard, FileText, Folder, Home, KeyRound, LayoutGrid, PanelLeft, Plus, Search, Settings, Users, Wallet } from "lucide-react";
import { Avatar } from "@opencode-ds/ui/components/avatar";
import { Badge } from "@opencode-ds/ui/components/badge";
import { Breadcrumbs } from "@opencode-ds/ui/components/breadcrumbs";
import { Button } from "@opencode-ds/ui/components/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@opencode-ds/ui/components/card";
import { Checkbox } from "@opencode-ds/ui/components/checkbox";
import { CommandMenu, type CommandItem } from "@opencode-ds/ui/components/command-menu";
import { ConsoleShell } from "@opencode-ds/ui/components/console-shell";
import { Dialog } from "@opencode-ds/ui/components/dialog";
import { EmptyState } from "@opencode-ds/ui/components/empty-state";
import { IconButton } from "@opencode-ds/ui/components/icon-button";
import { Input } from "@opencode-ds/ui/components/input";
import { Kbd } from "@opencode-ds/ui/components/kbd";
import { Progress } from "@opencode-ds/ui/components/progress";
import { RadioGroup } from "@opencode-ds/ui/components/radio-group";
import { SearchInput } from "@opencode-ds/ui/components/search-input";
import { SegmentedControl } from "@opencode-ds/ui/components/segmented-control";
import { Select } from "@opencode-ds/ui/components/select";
import { Separator } from "@opencode-ds/ui/components/separator";
import { Skeleton } from "@opencode-ds/ui/components/skeleton";
import { Spinner } from "@opencode-ds/ui/components/spinner";
import { Switch } from "@opencode-ds/ui/components/switch";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@opencode-ds/ui/components/table";
import { Tabs } from "@opencode-ds/ui/components/tabs";
import { Textarea } from "@opencode-ds/ui/components/textarea";
import { ThemeSwitcher } from "@opencode-ds/ui/components/theme-switcher";
import { toast } from "@opencode-ds/ui/components/toast";
import { Tooltip } from "@opencode-ds/ui/components/tooltip";

function Row({ children, wrap }: { children: React.ReactNode; wrap?: boolean }) {
  return <div className={wrap ? "flex flex-wrap items-center gap-2" : "flex items-center gap-2"}>{children}</div>;
}
function Stack({ children }: { children: React.ReactNode }) { return <div className="flex flex-col gap-3">{children}</div>; }

function CommandDemo() {
  const [open, setOpen] = React.useState(false);
  const items: CommandItem[] = [
    { value: "home", label: "Home", group: "Go to", icon: <Home />, hint: "G H" },
    { value: "usage", label: "Usage", group: "Go to", icon: <FileText /> },
    { value: "team", label: "Team members", group: "Go to", icon: <Users /> },
    { value: "mcp", label: "MCP servers", group: "Go to", icon: <LayoutGrid /> },
    { value: "new", label: "Create workspace", group: "Actions", icon: <Plus /> },
  ];
  return (
    <Stack>
      <div className="max-w-xs"><SearchInput onClick={() => setOpen(true)} /></div>
      <CommandMenu open={open} onOpenChange={setOpen} items={items} />
    </Stack>
  );
}

function DialogDemo() {
  const [open, setOpen] = React.useState(false);
  return (
    <>
      <Button variant="secondary" onClick={() => setOpen(true)}><Plus />Add rule</Button>
      <Dialog open={open} onOpenChange={setOpen} title="Add rule" description="Route requests from a group of members to a specific model." footer={<><Button variant="ghost" onClick={() => setOpen(false)}>Cancel</Button><Button variant="primary" onClick={() => { setOpen(false); toast.success("Rule saved"); }}>Save rule</Button></>}>
        <Stack>
          <Input label="Rule name" placeholder="Design team" />
          <Select label="Allowance" defaultValue="default"><option value="default">Team default</option><option value="custom">Custom limit</option></Select>
        </Stack>
      </Dialog>
    </>
  );
}

function SegmentedDemo() {
  const [value, setValue] = React.useState("line");
  return <Stack><SegmentedControl value={value} onValueChange={setValue} options={[{ value: "line", label: "Line" }, { value: "bars", label: "Bars" }]} /><SegmentedControl size="sm" defaultValue="daily" options={[{ value: "daily", label: "Daily" }, { value: "monthly", label: "Monthly" }]} /></Stack>;
}

function TabsDemo() {
  const [value, setValue] = React.useState("general");
  return <Tabs value={value} onValueChange={setValue} items={[{ value: "general", label: "General" }, { value: "billing", label: "Billing" }, { value: "usage", label: "Usage", badge: 15 }]} />;
}

export const demos: Record<string, () => React.ReactNode> = {
  avatar: () => (
    <Stack>
      <Row><Avatar name="Default" /><Avatar name="OpenCode" tone="blue" /><Avatar name="Design Team" tone="green" size="lg" /><Avatar name="Small" size="sm" /><Avatar name="XS" size="xs" /></Row>
    </Stack>
  ),
  badge: () => (
    <Stack>
      <Row wrap><Badge>429</Badge><Badge tone="danger" dot>Failed</Badge><Badge tone="success" dot>Active</Badge><Badge tone="warning">Go paused</Badge><Badge tone="info">Inference</Badge><Badge tone="accent">New</Badge></Row>
    </Stack>
  ),
  breadcrumbs: () => (
    <Stack>
      <Breadcrumbs items={[{ label: "Settings", href: "#" }, { label: "Workspace" }]} />
      <Breadcrumbs items={[{ label: "Logs", href: "#" }, { label: "Requests", href: "#" }, { label: "Dec 30, 23:39:05" }]} />
    </Stack>
  ),
  button: () => (
    <Stack>
      <Row wrap><Button variant="primary">Connect Go</Button><Button variant="secondary">Read more</Button><Button variant="ghost">Dismiss</Button><Button variant="danger">Delete</Button><Button loading>Saving</Button><Button disabled>Unavailable</Button></Row>
      <Row wrap><Button variant="primary" size="sm">Small</Button><Button variant="primary" size="md">Medium</Button><Button variant="primary" size="lg">Large</Button><Button variant="secondary"><Plus />Add rule</Button></Row>
    </Stack>
  ),
  card: () => (
    <Card className="max-w-sm">
      <CardHeader><div><CardTitle>Limits</CardTitle><CardDescription>When Go usage resets</CardDescription></div></CardHeader>
      <CardContent><Progress value={50} label="Monthly usage" /></CardContent>
      <CardFooter><Button variant="ghost" size="sm">Manage limits</Button></CardFooter>
    </Card>
  ),
  checkbox: () => (
    <Stack>
      <Checkbox label="Charge tax" description="Tax is calculated at checkout." defaultChecked />
      <Checkbox label="Track quantity" description="Show inventory count." />
      <Checkbox label="Disabled option" disabled />
    </Stack>
  ),
  "command-menu": () => <CommandDemo />,
  "console-shell": () => (
    <div className="h-[440px]">
      <ConsoleShell
        className="h-full min-h-0"
        workspace="Default"
        breadcrumbs={[{ label: "Home" }]}
        status={{ label: "Go paused · resets Mon 7:00 AM", tone: "warning" }}
        account={{ name: "Store owner", email: "owner@example.com" }}
        headerActions={<><Button variant="secondary" size="sm"><Bell />Personal spend alerts</Button><Badge tone="warning" dot>Go paused · resets Mon 7:00 AM</Badge></>}
        sections={[
          { items: [{ label: "Home", icon: <Home />, active: true }, { label: "Go subscription", icon: <CreditCard /> }, { label: "Usage", icon: <Wallet /> }, { label: "Logs", icon: <FileText /> }, { label: "Team", icon: <Users /> }] },
          { label: "Configure", items: [{ label: "API", icon: <KeyRound /> }, { label: "Rules", icon: <Folder /> }, { label: "MCP", icon: <LayoutGrid /> }, { label: "Billing", icon: <CreditCard /> }, { label: "Settings", icon: <Settings /> }] },
        ]}
      >
        <div className="flex flex-col gap-4 p-6">
          <div className="text-display text-content-base">Home</div>
          <p className="text-body text-content-muted">Console pattern preview — sidebar, search, breadcrumbs and surface stack rendered from the design system.</p>
        </div>
      </ConsoleShell>
    </div>
  ),
  dialog: () => <DialogDemo />,
  "empty-state": () => <EmptyState icon={<LayoutGrid />} title="No MCP servers connected" description="Connect a server to use its tools in OpenCode." action={<Button variant="primary" size="sm"><Plus />Connect</Button>} />,
  "icon-button": () => (
    <Row wrap>
      <IconButton label="Toggle sidebar"><PanelLeft /></IconButton>
      <IconButton label="Search" size="sm"><Search /></IconButton>
      <IconButton label="Add" size="lg" variant="outline"><Plus /></IconButton>
      <IconButton label="Settings" variant="outline"><Settings /></IconButton>
      <IconButton label="Disabled" disabled><Bell /></IconButton>
    </Row>
  ),
  input: () => (
    <Stack>
      <Input label="Workspace name" defaultValue="Default" hint="This name is used for display only." />
      <Input label="Email" placeholder="name@example.com" leading={<Search />} />
      <Input label="Domain" defaultValue="bad value" error="Enter a valid domain." />
      <Input label="Disabled" defaultValue="Locked" disabled />
    </Stack>
  ),
  kbd: () => <Row wrap><Kbd>Ctrl K</Kbd><Kbd>Esc</Kbd><Kbd>Enter</Kbd><Kbd>⌘ B</Kbd></Row>,
  progress: () => (
    <Stack>
      <div className="flex flex-col gap-1"><span className="text-body-sm text-content-muted">5-hour window · 0% used</span><Progress value={0} tone="accent" /></div>
      <div className="flex flex-col gap-1"><span className="text-body-sm text-content-muted">Monthly · 50% used</span><Progress value={50} tone="accent" /></div>
      <div className="flex flex-col gap-1"><span className="text-body-sm text-content-muted">Weekly · 100% used</span><Progress value={100} tone="danger" /></div>
      <Progress value={72} tone="success" size="sm" />
    </Stack>
  ),
  "radio-group": () => <RadioGroup label="Sharing" defaultValue="all" options={[{ value: "all", label: "All models", description: "Share usage across every model." }, { value: "paid", label: "Paid only" }, { value: "none", label: "Never", disabled: true }]} />,
  "search-input": () => <div className="max-w-xs"><SearchInput onClick={() => undefined} /></div>,
  "segmented-control": () => <SegmentedDemo />,
  select: () => <Select label="Digest" defaultValue="daily"><option value="realtime">As they happen</option><option value="daily">Daily summary</option><option value="weekly">Weekly summary</option></Select>,
  separator: () => <Stack><div className="text-body text-content-muted">Above the rule</div><Separator /><div className="text-body text-content-muted">Below the rule</div></Stack>,
  skeleton: () => <Stack><Skeleton className="h-7 w-48" /><Skeleton className="h-7 w-full" /><Skeleton className="h-24 w-full" /><Row><Skeleton className="size-8 rounded-pill" /><Skeleton className="h-4 w-32" /></Row></Stack>,
  spinner: () => <Row wrap><Spinner size="sm" /><Spinner /><Spinner size="lg" /><span className="text-body text-content-muted">Loading requests…</span></Row>,
  switch: () => (
    <Stack>
      <Switch label="Leaderboard visible to members" description="Admins can always view it." defaultChecked />
      <Switch label="OpenCode Web Search" description="$0.01 per successful search" />
      <Switch label="Member publishing" defaultChecked disabled />
    </Stack>
  ),
  table: () => (
    <Table>
      <TableHeader><TableRow><TableHead>Time</TableHead><TableHead>Status</TableHead><TableHead>Model</TableHead><TableHead>Tokens</TableHead></TableRow></TableHeader>
      <TableBody>
        <TableRow><TableCell className="text-content-muted">Dec 30, 23:39:05</TableCell><TableCell><Badge tone="success">200</Badge></TableCell><TableCell>DeepSeek V4.1 Flash</TableCell><TableCell className="tabular-nums">245,120</TableCell></TableRow>
        <TableRow><TableCell className="text-content-muted">Dec 30, 23:38:47</TableCell><TableCell><Badge tone="danger">429</Badge></TableCell><TableCell>DeepSeek V4.1 Flash</TableCell><TableCell className="tabular-nums">—</TableCell></TableRow>
        <TableRow><TableCell className="text-content-muted">Dec 30, 23:38:12</TableCell><TableCell><Badge tone="warning">500</Badge></TableCell><TableCell>DeepSeek V4.1 Flash</TableCell><TableCell className="tabular-nums">12,904</TableCell></TableRow>
      </TableBody>
    </Table>
  ),
  tabs: () => <TabsDemo />,
  textarea: () => <Textarea label="Instructions" placeholder="Shared instructions for everyone using OpenCode in this workspace." />,
  "theme-script": () => <p className="text-body text-content-muted">Rendered once in <code className="font-mono text-mono text-content-base">&lt;head&gt;</code> — applies the saved color scheme (dark by default) before paint.</p>,
  "theme-switcher": () => <Row><ThemeSwitcher /><ThemeSwitcher size="sm" /><span className="text-body-sm text-content-muted">md · sm</span></Row>,
  toast: () => <Row wrap><Button variant="secondary" onClick={() => toast("Settings saved")}>Default</Button><Button variant="secondary" onClick={() => toast.success("Notification settings saved", { description: "Daily summary · 08:00" })}>Success</Button><Button variant="secondary" onClick={() => toast.error("Request failed", { description: "429 · rate limit reached" })}>Error</Button></Row>,
  toaster: () => <p className="text-body text-content-muted">Mounted once in the root layout — trigger it from a <code className="font-mono text-mono text-content-base">toast()</code> call.</p>,
  tooltip: () => <Row><Tooltip content="Minimize sidebar"><IconButton label="Minimize sidebar" variant="outline"><PanelLeft /></IconButton></Tooltip><Tooltip content="Search the console (Ctrl K)" side="bottom"><IconButton label="Search"><Search /></IconButton></Tooltip></Row>,
};
