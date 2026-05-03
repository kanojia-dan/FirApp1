import React, { useState } from "react";
import axios from "axios";
import { toast } from "sonner";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Textarea } from "../components/ui/textarea";
import { Checkbox } from "../components/ui/checkbox";
import { Button } from "../components/ui/button";
import {
  Select, SelectTrigger, SelectValue, SelectContent, SelectItem,
} from "../components/ui/select";
import { t } from "../translations";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const emptyForm = {
  preferred_language: "en",
  full_name: "", email: "", phone: "",
  age_range: "", gender: "", nationality: "", visa_status: "",
  years_in_berlin: "", years_in_germany: "", marital_status: "",
  total_occupants: "", num_adults: "", num_children: "", children_ages: "",
  relationship_to_you: "", smokers: "", pets: "", members_on_contract: "",
  monthly_net_income: "", unemployment_or_wbs: "", occupation: "",
  employer: "", employment_duration: "",
  current_address: "", time_at_current_address: "", reason_for_moving: "",
  preferred_move_in_date: "", desired_lease_length: "", names_on_contract: "",
  prior_evictions: "",
  supporting_documents_note: "",
  consent: false,
};

export default function TenantForm({ lang }) {
  const T = t[lang];
  const [form, setForm] = useState({ ...emptyForm, preferred_language: lang });
  const [submitting, setSubmitting] = useState(false);

  const set = (key, value) => setForm((f) => ({ ...f, [key]: value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.consent) {
      toast.error(T.consent_required);
      return;
    }
    setSubmitting(true);
    try {
      await axios.post(`${API}/applications`, form);
      toast.success(T.success);
      setForm({ ...emptyForm, preferred_language: lang });
    } catch (err) {
      console.error(err);
      toast.error(T.error);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="application" className="py-20 md:py-28" data-testid="application-section">
      <div className="max-w-4xl mx-auto px-6 md:px-12">
        <div className="mb-10">
          <p className="label-eyebrow">{T.form_eyebrow}</p>
          <h2 className="mt-4 text-2xl sm:text-3xl lg:text-4xl tracking-tight font-medium text-[#1A1C1A] leading-tight">
            {T.form_title}
          </h2>
          <p className="mt-4 text-[#5C615D]">{T.form_subtitle}</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-white rounded-md border border-[#E6E8E6] p-6 md:p-10 space-y-10" data-testid="tenant-form">
          {/* Language */}
          <div>
            <SectionHeading>{T.section_personal}</SectionHeading>
            <div className="grid md:grid-cols-2 gap-5 mt-6">
              <Field label={T.lbl_lang}>
                <Select value={form.preferred_language} onValueChange={(v) => set("preferred_language", v)}>
                  <SelectTrigger data-testid="input-preferred-language"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="en">English</SelectItem>
                    <SelectItem value="de">Deutsch</SelectItem>
                  </SelectContent>
                </Select>
              </Field>
              <Field label={T.lbl_name} required>
                <Input required value={form.full_name} onChange={(e) => set("full_name", e.target.value)} data-testid="input-full-name" />
              </Field>
              <Field label={T.lbl_email} required>
                <Input required type="email" value={form.email} onChange={(e) => set("email", e.target.value)} data-testid="input-email" />
              </Field>
              <Field label={T.lbl_phone} required>
                <Input required value={form.phone} onChange={(e) => set("phone", e.target.value)} placeholder="+49 …" data-testid="input-phone" />
              </Field>
              <Field label={T.lbl_age}>
                <SelectPlain value={form.age_range} onChange={(v) => set("age_range", v)} options={T.age_options} testid="input-age-range" placeholder={T.placeholder_select} />
              </Field>
              <Field label={T.lbl_gender}>
                <SelectPlain value={form.gender} onChange={(v) => set("gender", v)} options={T.gender_options} testid="input-gender" placeholder={T.placeholder_select} />
              </Field>
              <Field label={T.lbl_nationality}>
                <Input value={form.nationality} onChange={(e) => set("nationality", e.target.value)} data-testid="input-nationality" />
              </Field>
              <Field label={T.lbl_visa}>
                <Input value={form.visa_status} onChange={(e) => set("visa_status", e.target.value)} data-testid="input-visa" />
              </Field>
              <Field label={T.lbl_berlin}>
                <Input value={form.years_in_berlin} onChange={(e) => set("years_in_berlin", e.target.value)} data-testid="input-years-berlin" />
              </Field>
              <Field label={T.lbl_germany}>
                <Input value={form.years_in_germany} onChange={(e) => set("years_in_germany", e.target.value)} data-testid="input-years-germany" />
              </Field>
              <Field label={T.lbl_marital}>
                <SelectPlain value={form.marital_status} onChange={(v) => set("marital_status", v)} options={T.marital_options} testid="input-marital" placeholder={T.placeholder_select} />
              </Field>
            </div>
          </div>

          {/* Household */}
          <div>
            <SectionHeading>{T.section_household}</SectionHeading>
            <div className="grid md:grid-cols-2 gap-5 mt-6">
              <Field label={T.lbl_total}>
                <Input type="number" min="1" value={form.total_occupants} onChange={(e) => set("total_occupants", e.target.value)} data-testid="input-total-occupants" />
              </Field>
              <Field label={T.lbl_adults}>
                <Input type="number" min="0" value={form.num_adults} onChange={(e) => set("num_adults", e.target.value)} data-testid="input-num-adults" />
              </Field>
              <Field label={T.lbl_children}>
                <Input type="number" min="0" value={form.num_children} onChange={(e) => set("num_children", e.target.value)} data-testid="input-num-children" />
              </Field>
              <Field label={T.lbl_child_ages}>
                <Input value={form.children_ages} onChange={(e) => set("children_ages", e.target.value)} data-testid="input-children-ages" />
              </Field>
              <Field label={T.lbl_relationship}>
                <Input value={form.relationship_to_you} onChange={(e) => set("relationship_to_you", e.target.value)} data-testid="input-relationship" />
              </Field>
              <Field label={T.lbl_smoke}>
                <SelectPlain value={form.smokers} onChange={(v) => set("smokers", v)} options={T.yesno} testid="input-smokers" placeholder={T.placeholder_select} />
              </Field>
              <Field label={T.lbl_pets}>
                <Input value={form.pets} onChange={(e) => set("pets", e.target.value)} data-testid="input-pets" />
              </Field>
              <Field label={T.lbl_contract}>
                <Input type="number" min="1" value={form.members_on_contract} onChange={(e) => set("members_on_contract", e.target.value)} data-testid="input-members-on-contract" />
              </Field>
            </div>
          </div>

          {/* Income */}
          <div>
            <SectionHeading>{T.section_income}</SectionHeading>
            <div className="grid md:grid-cols-2 gap-5 mt-6">
              <Field label={T.lbl_income}>
                <Input value={form.monthly_net_income} onChange={(e) => set("monthly_net_income", e.target.value)} data-testid="input-income" />
              </Field>
              <Field label={T.lbl_wbs}>
                <Input value={form.unemployment_or_wbs} onChange={(e) => set("unemployment_or_wbs", e.target.value)} data-testid="input-wbs" />
              </Field>
              <Field label={T.lbl_occupation}>
                <Input value={form.occupation} onChange={(e) => set("occupation", e.target.value)} data-testid="input-occupation" />
              </Field>
              <Field label={T.lbl_employer}>
                <Input value={form.employer} onChange={(e) => set("employer", e.target.value)} data-testid="input-employer" />
              </Field>
              <Field label={T.lbl_empduration}>
                <Input value={form.employment_duration} onChange={(e) => set("employment_duration", e.target.value)} data-testid="input-employment-duration" />
              </Field>
            </div>
          </div>

          {/* Housing */}
          <div>
            <SectionHeading>{T.section_housing}</SectionHeading>
            <div className="grid md:grid-cols-2 gap-5 mt-6">
              <Field label={T.lbl_curaddress} full>
                <Input value={form.current_address} onChange={(e) => set("current_address", e.target.value)} data-testid="input-current-address" />
              </Field>
              <Field label={T.lbl_cur_duration}>
                <Input value={form.time_at_current_address} onChange={(e) => set("time_at_current_address", e.target.value)} data-testid="input-time-at-current" />
              </Field>
              <Field label={T.lbl_movein}>
                <Input type="date" value={form.preferred_move_in_date} onChange={(e) => set("preferred_move_in_date", e.target.value)} data-testid="input-move-in" />
              </Field>
              <Field label={T.lbl_reason} full>
                <Textarea rows={3} value={form.reason_for_moving} onChange={(e) => set("reason_for_moving", e.target.value)} data-testid="input-reason" />
              </Field>
              <Field label={T.lbl_lease}>
                <Input value={form.desired_lease_length} onChange={(e) => set("desired_lease_length", e.target.value)} data-testid="input-lease" />
              </Field>
              <Field label={T.lbl_names}>
                <Input value={form.names_on_contract} onChange={(e) => set("names_on_contract", e.target.value)} data-testid="input-names-on-contract" />
              </Field>
              <Field label={T.lbl_evict} full>
                <Textarea rows={2} value={form.prior_evictions} onChange={(e) => set("prior_evictions", e.target.value)} data-testid="input-evictions" />
              </Field>
            </div>
          </div>

          {/* Docs */}
          <div>
            <SectionHeading>{T.section_docs}</SectionHeading>
            <Field label={T.lbl_docs} full>
              <Textarea rows={3} value={form.supporting_documents_note} onChange={(e) => set("supporting_documents_note", e.target.value)} data-testid="input-docs" />
            </Field>
          </div>

          {/* Consent */}
          <div className="bg-[#F3F4F1] rounded-md p-6 border border-[#E6E8E6]">
            <p className="label-eyebrow">{T.consent_title}</p>
            <p className="mt-3 text-sm text-[#5C615D] leading-relaxed">{T.consent_body}</p>
            <a
              href="https://eur-lex.europa.eu/eli/reg/2016/679/oj"
              target="_blank"
              rel="noreferrer"
              className="mt-3 inline-block text-sm text-[#2D332F] underline underline-offset-4 hover:text-[#424A45]"
              data-testid="privacy-policy-link"
            >
              {T.read_policy}
            </a>
            <div className="mt-5 flex items-start gap-3">
              <Checkbox
                id="consent"
                checked={form.consent}
                onCheckedChange={(v) => set("consent", !!v)}
                data-testid="input-consent"
              />
              <Label htmlFor="consent" className="text-sm text-[#1A1C1A] leading-snug cursor-pointer">
                {T.consent_label}
              </Label>
            </div>
          </div>

          <Button
            type="submit"
            disabled={submitting}
            data-testid="tenant-form-submit"
            className="bg-[#2D332F] hover:bg-[#424A45] text-white rounded-full h-12 px-8"
          >
            {submitting ? T.submitting : T.submit}
          </Button>
        </form>
      </div>
    </section>
  );
}

function SectionHeading({ children }) {
  return <h3 className="text-lg font-heading font-medium text-[#1A1C1A]">{children}</h3>;
}

function Field({ label, children, required, full }) {
  return (
    <div className={full ? "md:col-span-2" : ""}>
      <Label className="text-xs tracking-wider uppercase font-semibold text-[#5C615D]">
        {label}{required && <span className="text-red-600"> *</span>}
      </Label>
      <div className="mt-2">{children}</div>
    </div>
  );
}

function SelectPlain({ value, onChange, options, placeholder, testid }) {
  return (
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger data-testid={testid}><SelectValue placeholder={placeholder} /></SelectTrigger>
      <SelectContent>
        {options.map((o) => <SelectItem key={o} value={o}>{o}</SelectItem>)}
      </SelectContent>
    </Select>
  );
}
