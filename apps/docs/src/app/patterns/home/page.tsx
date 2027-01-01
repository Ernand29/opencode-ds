import { Activity, ArrowRight, Bell, CreditCard, FileText, Folder, Home, KeyRound, LayoutGrid, Settings, Users, Wallet } from "lucide-react";
import { ConsoleShell } from "@opencode-ds/ui/components/console-shell";
import { Button } from "@opencode-ds/ui/components/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@opencode-ds/ui/components/card";
import { Badge } from "@opencode-ds/ui/components/badge";
import { Progress } from "@opencode-ds/ui/components/progress";
import { Avatar } from "@opencode-ds/ui/components/avatar";

export default function HomePattern() {
  const requests = ["23:39:05", "23:38:47", "23:38:12", "23:37:58"];
  return (
    <ConsoleShell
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
      <div className="grid grid-cols-1 gap-6 p-8 xl:grid-cols-[minmax(0,1fr)_360px]">
        <div className="flex min-w-0 flex-col gap-6">
          <Card className="overflow-hidden">
            <CardContent className="p-5">
              <div className="mb-3 flex items-center justify-between text-caption text-content-faint"><span>600%</span><span>DEC 29 — JAN 29</span></div>
              <svg viewBox="0 0 640 190" className="h-48 w-full" role="img" aria-label="Usage forecast chart">
                <defs><linearGradient id="g" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="var(--oc-state-warning-fg)" stopOpacity=".18" /><stop offset="1" stopColor="var(--oc-state-warning-fg)" stopOpacity="0" /></linearGradient></defs>
                {[30, 80, 130, 180].map((y) => <line key={y} x1="0" x2="640" y1={y} y2={y} stroke="var(--oc-border-muted)" strokeDasharray="3 4" />)}
                <path d="M8 178 C90 168 130 140 190 92 C260 40 420 22 632 8 L632 190 L8 190 Z" fill="url(#g)" />
                <path d="M8 178 C90 168 130 140 190 92 C260 40 420 22 632 8" fill="none" stroke="var(--oc-state-warning-fg)" strokeWidth="2" />
                <circle cx="190" cy="92" r="4" fill="var(--oc-surface-base)" stroke="var(--oc-state-warning-fg)" strokeWidth="2" />
                <circle cx="632" cy="8" r="4" fill="var(--oc-state-warning-fg)" />
              </svg>
              <div className="mt-2 flex items-center justify-between text-body-sm text-content-muted"><span>Averaging <span className="text-content-base">15.6%</span> a day</span><span className="flex gap-4"><span>Usage</span><span>Forecast</span><span>Monthly limit</span></span></div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <Card>
              <CardHeader><div><CardTitle className="text-subheading">Limits</CardTitle><CardDescription className="text-body-sm">When Go usage resets</CardDescription></div><ArrowRight className="size-4 text-content-faint" /></CardHeader>
              <CardContent className="flex flex-col gap-4 pt-3">
                <div className="flex flex-col gap-1.5"><div className="flex justify-between text-body-sm"><span className="text-content-base">5-hour window</span><span className="text-content-muted">0% used</span></div><Progress value={0} /></div>
                <div className="flex flex-col gap-1.5"><div className="flex justify-between text-body-sm"><span className="text-content-base">Weekly</span><span className="text-content-muted">100% used</span></div><Progress value={100} tone="danger" /></div>
                <div className="flex flex-col gap-1.5"><div className="flex justify-between text-body-sm"><span className="text-content-base">Monthly</span><span className="text-content-muted">50% used</span></div><Progress value={50} /></div>
                <div className="rounded-md border border-state-danger-border bg-state-danger-bg px-3 py-2 text-body-sm text-state-danger-fg">Weekly limit reached. Go resumes in 2d 14h.</div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader><div><CardTitle className="text-subheading">Models</CardTitle><CardDescription className="text-body-sm">Most used this period</CardDescription></div><ArrowRight className="size-4 text-content-faint" /></CardHeader>
              <CardContent className="flex flex-col gap-3 pt-3">
                <div className="flex items-center gap-2"><Avatar name="DeepSeek" size="sm" tone="yellow" /><span className="min-w-0 flex-1 truncate text-body-sm text-content-base">DeepSeek V4.1 Flash</span><span className="text-body-sm text-content-muted">100%</span></div>
                <Progress value={100} />
                <div className="mt-2 flex items-center justify-between border-t border-border-muted pt-3 text-body-sm"><span className="text-content-muted">Requests</span><span className="text-content-base">15,487</span></div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader><div><CardTitle className="text-subheading">Billing</CardTitle><CardDescription className="text-body-sm">Requests stop at Go limits</CardDescription></div><ArrowRight className="size-4 text-content-faint" /></CardHeader>
              <CardContent className="flex flex-col gap-3 pt-3">
                <div className="flex items-center justify-between pt-6"><span className="text-body-sm text-content-muted">Balance</span><span className="text-metric text-content-base">$0.20</span></div>
                <Button variant="secondary" size="sm" className="w-fit">Manage limits</Button>
              </CardContent>
            </Card>
          </div>
        </div>

        <div className="flex min-w-0 flex-col gap-6">
          <div className="rounded-xl border border-border-focus bg-state-info-bg p-4 text-state-info-fg">
            <div className="text-subheading">Sign in from OpenCode, or set up another coding agent.</div>
            <button type="button" className="mt-4 flex items-center gap-1 text-body-sm text-state-info-fg"><span>Show guide</span><ArrowRight className="size-3.5" /></button>
          </div>
          <Card>
            <CardHeader><CardTitle className="text-subheading">Requests</CardTitle><span className="text-body-sm text-content-muted">Last 40 requests</span></CardHeader>
            <CardContent className="flex flex-col gap-2 pt-3">
              {requests.map((t) => (
                <div key={t} className="flex items-center gap-2 text-body-sm"><Badge tone="danger">429</Badge><Avatar name="DeepSeek" size="xs" tone="yellow" /><span className="min-w-0 flex-1 truncate text-content-base">DeepSeek V4.1 Flash</span><span className="shrink-0 text-content-faint">{t}</span></div>
              ))}
              <Button variant="ghost" size="sm" className="mt-1 w-fit self-end">Details<ArrowRight className="size-3.5" /></Button>
            </CardContent>
          </Card>
          <Card>
            <CardHeader><CardTitle className="text-subheading">Audit</CardTitle><span className="text-body-sm text-content-muted">8 changes this week</span></CardHeader>
            <CardContent className="flex flex-col gap-3 pt-3">
              <div className="flex items-center gap-2 text-body-sm"><Avatar name="Store owner" size="xs" /><span className="text-content-base">Store owner</span><span className="ml-auto text-content-faint">Dec 29, 2026</span></div>
              <div className="flex items-center gap-2 text-body-sm"><Activity className="size-3.5 text-content-faint" /><span className="text-content-muted">Created openbot</span></div>
              <Button variant="ghost" size="sm" className="w-fit self-end">Details<ArrowRight className="size-3.5" /></Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </ConsoleShell>
  );
}
