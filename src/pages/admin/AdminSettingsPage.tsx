import { useEffect, useState } from 'react';
import { AlertTriangle, CheckCircle2, Database, Image, LockKeyhole, Mail, RefreshCw, Save, Truck } from 'lucide-react';
import { useCatalogStore } from '../../stores/useCatalogStore';
import { useAccountStore } from '../../stores/useAccountStore';
import { useUIStore } from '../../stores/useUIStore';
import { usePageMeta } from '../../hooks/usePageMeta';
import { brand } from '../../config/brand';
import { imageGenerationConfig } from '../../config/imageGeneration';
import { FormField, Toggle } from '../../components/ui/FormBits';
import { AdminCard, AdminChip, AdminNote, AdminPageHeader } from '../../components/admin/AdminUI';
import { ConfirmDialog } from '../../components/ui/Overlay';
import type { AdminSettings } from '../../types';

export const AdminSettingsPage = () => {
  usePageMeta({ title: 'Settings | Glowvia Admin', description: 'Demonstration store settings.', noIndex: true, path: '/admin/settings' });
  const settings = useCatalogStore((state) => state.settings);
  const updateSettings = useCatalogStore((state) => state.updateSettings);
  const resetCatalog = useCatalogStore((state) => state.resetCatalog);
  const addToast = useUIStore((state) => state.addToast);
  const [form, setForm] = useState<AdminSettings>(settings);
  const [announcements, setAnnouncements] = useState(settings.announcementMessages.join('\n'));
  const [error, setError] = useState('');
  const [resetCatalogOpen, setResetCatalogOpen] = useState(false);
  const [resetAllOpen, setResetAllOpen] = useState(false);
  const orders = useAccountStore((state) => state.orders);

  useEffect(() => {
    setForm(settings);
    setAnnouncements(settings.announcementMessages.join('\n'));
  }, [settings]);

  const set = <K extends keyof AdminSettings>(key: K, value: AdminSettings[K]) => setForm((current) => ({ ...current, [key]: value }));

  const save = (event: React.FormEvent) => {
    event.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(form.supportEmail)) { setError('Enter a valid support email.'); return; }
    if (!form.supportPhone.trim()) { setError('Enter a support phone number.'); return; }
    if (form.standardShipping < 0 || form.expressShipping < 0 || form.freeShippingThreshold < 0 || form.codFee < 0) { setError('Shipping values cannot be negative.'); return; }
    const messages = announcements.split('\n').map((line) => line.trim()).filter(Boolean);
    if (messages.length === 0) { setError('Add at least one announcement message.'); return; }
    updateSettings({ ...form, announcementMessages: messages });
    setError('');
    addToast({ tone: 'success', title: 'Settings saved', description: 'Shipping, COD and announcement changes are live in this browser.' });
  };

  const resetAll = () => {
    ['glowvia-shop-v1', 'glowvia-account-v2', 'glowvia-catalog-v3', 'glowvia-recent-searches', 'glowvia-announcement-closed'].forEach((key) => {
      try { window.localStorage.removeItem(key); } catch { /* ignore */ }
    });
    window.location.href = '/admin';
  };

  return (
    <div className="admin-page">
      <AdminPageHeader
        eyebrow="System"
        title={<>Store <em>settings.</em></>}
        description="Operational values for the demonstration, clearly separated from production integrations. Changes apply to the storefront immediately."
        actions={<button type="submit" form="admin-settings-form" className="admin-btn admin-btn--primary"><Save size={15} /> Save settings</button>}
      />
      <AdminNote tone="warning"><AlertTriangle size={15} /> These are local demonstration settings. No payment, email, courier, tax or authentication service is connected.</AdminNote>

      <form id="admin-settings-form" onSubmit={save} className="admin-settings-layout">
        <div>
          <AdminCard title="Business details" subtitle="Support contact and display values">
            <div className="admin-form-grid">
              <div className="admin-form-row">
                <FormField label="Store name" htmlFor="settings-store" required><input id="settings-store" value={form.storeName} onChange={(event) => set('storeName', event.target.value)}  placeholder="GLOWVIA SKIN"/></FormField>
                <FormField label="Currency" htmlFor="settings-currency" hint="Configured in brand.ts for display"><input id="settings-currency" value={form.currency} readOnly  placeholder="PKR"/></FormField>
              </div>
              <div className="admin-form-row">
                <FormField label="Support email" htmlFor="settings-email" required><input id="settings-email" type="email" value={form.supportEmail} onChange={(event) => set('supportEmail', event.target.value)}  placeholder="care@glowvia.example"/></FormField>
                <FormField label="Support phone" htmlFor="settings-phone" required><input id="settings-phone" value={form.supportPhone} onChange={(event) => set('supportPhone', event.target.value)}  placeholder="+92 300 000 0000"/></FormField>
                <FormField label="Timezone" htmlFor="settings-timezone"><input id="settings-timezone" value={form.timezone} readOnly  placeholder="Asia/Karachi"/></FormField>
              </div>
              <p className="admin-note">Brand wordmark, social links, address and legal identity stay in <code>src/config/brand.ts</code>. They are not editable from this demo to keep the business configuration explicit.</p>
            </div>
          </AdminCard>

          <AdminCard title="Shipping & thresholds" subtitle="PKR values used by the cart and checkout">
            <div className="admin-form-grid">
              <div className="admin-form-row">
                <FormField label="Standard delivery (PKR)" htmlFor="settings-standard" required><input id="settings-standard" type="number" min={0} value={form.standardShipping} onChange={(event) => set('standardShipping', Number(event.target.value))}  placeholder="350"/></FormField>
                <FormField label="Express delivery (PKR)" htmlFor="settings-express" required><input id="settings-express" type="number" min={0} value={form.expressShipping} onChange={(event) => set('expressShipping', Number(event.target.value))}  placeholder="650"/></FormField>
                <FormField label="Free delivery threshold (PKR)" htmlFor="settings-threshold" required><input id="settings-threshold" type="number" min={0} value={form.freeShippingThreshold} onChange={(event) => set('freeShippingThreshold', Number(event.target.value))}  placeholder="15000"/></FormField>
              </div>
              <p className="admin-note"><Truck size={13} /> Delivery estimates and courier coverage are descriptive only. A real integration would need serviceable postcodes, rate cards and webhooks.</p>
            </div>
          </AdminCard>

          <AdminCard title="Payments" subtitle="Configuration only; no processing">
            <Toggle label="Cash on delivery" description="Enables COD in checkout and adds the handling fee below. A real business must decide whether to offer COD." checked={form.codEnabled} onChange={(value) => set('codEnabled', value)} />
            <Toggle label="Bank transfer (manual confirmation)" description="Shows the manual bank transfer option. No account details or verification are implemented." checked={form.bankTransferEnabled} onChange={(value) => set('bankTransferEnabled', value)} />
            <div className="admin-form-grid" style={{ marginTop: '0.8rem' }}>
              <FormField label="COD handling fee (PKR)" htmlFor="settings-cod-fee"><input id="settings-cod-fee" type="number" min={0} value={form.codFee} onChange={(event) => set('codFee', Number(event.target.value))}  placeholder="100"/></FormField>
            </div>
            <AdminNote>Card payments remain unavailable. Do not paste provider keys into this frontend. Use server-side environment variables when an integration exists.</AdminNote>
          </AdminCard>

          <AdminCard title="Announcement bar" subtitle="One message per line; rotates in the storefront">
            <FormField label="Messages" htmlFor="settings-announcements" hint={`${announcements.split('\n').filter(Boolean).length} messages`}>
              <textarea id="settings-announcements" rows={4} value={announcements} onChange={(event) => setAnnouncements(event.target.value)}  placeholder="Add one announcement per line ? delivery, campaign or offer copy." />
            </FormField>
            <div className="admin-announcement-preview" style={{ marginTop: '0.8rem' }}>{announcements.split('\n').filter(Boolean)[0] ?? 'No announcement set'}</div>
          </AdminCard>

          <AdminCard title="Maintenance & storefront" subtitle="Local demonstration switch">
            <Toggle label="Maintenance mode" description="Demonstration flag only. The storefront does not currently block traffic when enabled." checked={form.maintenanceMode} onChange={(value) => set('maintenanceMode', value)} />
            <AdminNote>Wiring maintenance mode to an actual gate requires a server or edge configuration. Do not present this toggle as an operational control.</AdminNote>
          </AdminCard>

          {error && <p className="field__error" role="alert" style={{ marginTop: '0.8rem' }}>{error}</p>}
        </div>

        <aside>
          <AdminCard title="Integration status" subtitle="What is real, and what is not">
            <div className="admin-integration-list">
              <div><span className="is-off"><LockKeyhole size={14} /></span><div><strong>Authentication</strong><p>Demo accounts only. Session flag in localStorage.</p><AdminChip tone="gold">Not production</AdminChip></div></div>
              <div><span className="is-off"><Database size={14} /></span><div><strong>Database & orders</strong><p>Browser localStorage; no persistence across devices.</p><AdminChip tone="gold">Not connected</AdminChip></div></div>
              <div><span className="is-off"><Mail size={14} /></span><div><strong>Email / SMS</strong><p>Newsletter and forms validate locally only.</p><AdminChip tone="gold">Not connected</AdminChip></div></div>
              <div><span className="is-off"><Truck size={14} /></span><div><strong>Courier & tracking</strong><p>Status timelines are simulated.</p><AdminChip tone="gold">Not connected</AdminChip></div></div>
              <div><span className="is-on"><Image size={14} /></span><div><strong>Generated imagery</strong><p>Recraft V4.1 Flash V2 assets are included.</p><AdminChip tone="sage">Build-time</AdminChip></div></div>
            </div>
            <div className="admin-note">
              <strong>Image model:</strong> <code>{imageGenerationConfig.model}</code><br />
              Generated images are static assets in <code>/public/images</code>. Runtime regeneration requires a server endpoint and <code>{imageGenerationConfig.envVar}</code>.
            </div>
          </AdminCard>

          <AdminCard title="Demo data" subtitle="Local browser state">
            <div className="admin-data-summary">
              <div><span>Products</span><strong>{useCatalogStore.getState().products.length}</strong></div>
              <div><span>Orders</span><strong>{orders.length}</strong></div>
              <div><span>Storage</span><strong>localStorage</strong></div>
            </div>
            <button type="button" className="admin-btn admin-btn--full" onClick={() => setResetCatalogOpen(true)}><RefreshCw size={14} /> Reset catalogue only</button>
            <button type="button" className="admin-btn admin-btn--full" style={{ marginTop: '0.5rem' }} onClick={() => setResetAllOpen(true)}><AlertTriangle size={14} /> Reset all demo data</button>
            <p className="admin-note">Resetting the catalogue restores all seeded products, categories, brands, guides, collections, banners, coupons and settings. Orders and account data remain.</p>
          </AdminCard>

          <AdminCard title="Environment" subtitle="Read-only configuration">
            <dl className="admin-detail-list">
              <div><dt>Currency</dt><dd>{brand.currency}</dd></div>
              <div><dt>Timezone</dt><dd>{brand.timezone}</dd></div>
              <div><dt>Image model</dt><dd style={{ wordBreak: 'break-word' }}>{imageGenerationConfig.model}</dd></div>
              <div><dt>API endpoint</dt><dd>{imageGenerationConfig.endpoint}</dd></div>
              <div><dt>Build</dt><dd>Frontend demo</dd></div>
            </dl>
            <p className="admin-note"><CheckCircle2 size={13} /> To go live: connect secure auth, a database, payment and courier providers, transactional email, media storage, analytics with consent, and server-side image generation.</p>
          </AdminCard>
        </aside>
      </form>

      <ConfirmDialog open={resetCatalogOpen} onClose={() => setResetCatalogOpen(false)} onConfirm={() => { resetCatalog(); addToast({ tone: 'success', title: 'Catalogue reset', description: 'All seeded products and content restored.' }); }} title="Reset the catalogue?" description="All product, category, brand, guide, banner, collection, coupon and settings changes in this browser will be replaced with the original demonstration data. Orders and customer records remain." confirmLabel="Reset catalogue" destructive />
      <ConfirmDialog open={resetAllOpen} onClose={() => setResetAllOpen(false)} onConfirm={resetAll} title="Reset all demonstration data?" description="This clears shop, account, catalogue, search and announcement state from localStorage, then reloads the admin. It cannot be undone." confirmLabel="Reset everything" destructive />
    </div>
  );
};
