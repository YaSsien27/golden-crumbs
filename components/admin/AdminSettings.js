"use client";

import SettingsForm from "@/components/admin/SettingsForm";
import PageMessage from "@/components/ui/PageMessage";
import { useShopSettings } from "@/hooks/useShopSettings";
import { PageTitle } from "@/components/ui/Headings";

export default function AdminSettings() {
  const { settings, loading, error } = useShopSettings();

  return (
    <div className="flex flex-col gap-6">
      <PageTitle>Settings</PageTitle>
      {loading && <PageMessage>Loading settings…</PageMessage>}
      {error && <PageMessage>We couldn&apos;t load the settings. Please refresh the page.</PageMessage>}
      {settings && !loading && <SettingsForm settings={settings} />}
    </div>
  );
}
