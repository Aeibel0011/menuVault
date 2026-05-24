"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { FormField, SelectInput } from "@/components/admin/form-field";
import { usePlatform } from "@/hooks/use-platform";
import type { PlatformSettings } from "@/types";
import {
  Settings,
  MessageCircle,
  Palette,
  Bell,
  Store,
} from "lucide-react";

export default function AdminSettingsPage() {
  const { settings, updateSettings } = usePlatform();
  const [draft, setDraft] = useState<PlatformSettings>(settings);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setDraft(settings);
  }, [settings]);

  const save = () => {
    updateSettings(draft);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div>
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="font-display text-3xl font-bold text-white">
            Platform Settings
          </h1>
          <p className="mt-1 text-zinc-500">
            Support, branding defaults, and restaurant onboarding preferences
          </p>
        </div>
        {saved && (
          <span className="text-sm text-emerald-400">Settings saved</span>
        )}
      </div>

      <div className="max-w-2xl space-y-6">
        <Card className="border-zinc-800">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Settings className="h-5 w-5 text-violet-400" />
              General
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <FormField label="Platform Name">
              <Input
                value={draft.platformName}
                onChange={(e) =>
                  setDraft((d) => ({ ...d, platformName: e.target.value }))
                }
              />
            </FormField>
            <FormField label="Support Email">
              <Input
                value={draft.supportEmail}
                onChange={(e) =>
                  setDraft((d) => ({ ...d, supportEmail: e.target.value }))
                }
              />
            </FormField>
          </CardContent>
        </Card>

        <Card className="border-zinc-800">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MessageCircle className="h-5 w-5 text-[#25D366]" />
              WhatsApp Support
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <FormField label="WhatsApp Number (with country code, no +)">
              <Input
                value={draft.whatsappNumber}
                onChange={(e) =>
                  setDraft((d) => ({ ...d, whatsappNumber: e.target.value }))
                }
                placeholder="919876543210"
              />
            </FormField>
            <FormField label="Default Support Message">
              <textarea
                value={draft.whatsappMessage}
                onChange={(e) =>
                  setDraft((d) => ({ ...d, whatsappMessage: e.target.value }))
                }
                rows={3}
                className="flex w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white focus:border-violet-500/50 focus:outline-none focus:ring-2 focus:ring-violet-500/20"
              />
            </FormField>
          </CardContent>
        </Card>

        <Card className="border-zinc-800">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Palette className="h-5 w-5 text-violet-400" />
              Branding Defaults
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <FormField label="Default Primary Color">
              <Input
                value={draft.defaultPrimaryColor}
                onChange={(e) =>
                  setDraft((d) => ({
                    ...d,
                    defaultPrimaryColor: e.target.value,
                  }))
                }
              />
            </FormField>
            <FormField label="Default Accent Color">
              <Input
                value={draft.defaultAccentColor}
                onChange={(e) =>
                  setDraft((d) => ({
                    ...d,
                    defaultAccentColor: e.target.value,
                  }))
                }
              />
            </FormField>
            <FormField label="QR Code Style">
              <SelectInput
                value={draft.qrStyle}
                onChange={(e) =>
                  setDraft((d) => ({
                    ...d,
                    qrStyle: e.target.value as PlatformSettings["qrStyle"],
                  }))
                }
              >
                <option value="classic">Classic</option>
                <option value="rounded">Rounded</option>
                <option value="brand">Brand (dark foreground)</option>
              </SelectInput>
            </FormField>
          </CardContent>
        </Card>

        <Card className="border-zinc-800">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Store className="h-5 w-5 text-violet-400" />
              New Restaurant Defaults
            </CardTitle>
          </CardHeader>
          <CardContent className="grid gap-4 sm:grid-cols-2">
            <FormField label="Default Plan">
              <SelectInput
                value={draft.restaurantDefaults.plan}
                onChange={(e) =>
                  setDraft((d) => ({
                    ...d,
                    restaurantDefaults: {
                      ...d.restaurantDefaults,
                      plan: e.target.value as PlatformSettings["restaurantDefaults"]["plan"],
                    },
                  }))
                }
              >
                <option value="starter">Starter</option>
                <option value="premium">Premium</option>
                <option value="enterprise">Enterprise</option>
              </SelectInput>
            </FormField>
            <FormField label="Default Status">
              <SelectInput
                value={draft.restaurantDefaults.status}
                onChange={(e) =>
                  setDraft((d) => ({
                    ...d,
                    restaurantDefaults: {
                      ...d.restaurantDefaults,
                      status: e.target.value as PlatformSettings["restaurantDefaults"]["status"],
                    },
                  }))
                }
              >
                <option value="active">Active</option>
                <option value="pending">Pending</option>
                <option value="inactive">Inactive</option>
              </SelectInput>
            </FormField>
          </CardContent>
        </Card>

        <Card className="border-zinc-800">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bell className="h-5 w-5 text-violet-400" />
              Notifications
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <label className="flex items-center justify-between text-sm text-zinc-300">
              New restaurant signups
              <input
                type="checkbox"
                checked={draft.notifications.newSignups}
                onChange={(e) =>
                  setDraft((d) => ({
                    ...d,
                    notifications: {
                      ...d.notifications,
                      newSignups: e.target.checked,
                    },
                  }))
                }
                className="h-5 w-5 rounded"
              />
            </label>
            <label className="flex items-center justify-between text-sm text-zinc-300">
              Support requests
              <input
                type="checkbox"
                checked={draft.notifications.supportRequests}
                onChange={(e) =>
                  setDraft((d) => ({
                    ...d,
                    notifications: {
                      ...d.notifications,
                      supportRequests: e.target.checked,
                    },
                  }))
                }
                className="h-5 w-5 rounded"
              />
            </label>
          </CardContent>
        </Card>

        <Button variant="admin" size="lg" className="w-full" onClick={save}>
          Save All Settings
        </Button>
      </div>
    </div>
  );
}
