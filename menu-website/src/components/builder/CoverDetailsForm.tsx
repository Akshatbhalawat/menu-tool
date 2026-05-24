import type { CompanyProfile } from "@/domain/company-profile";
import type { EventSummary } from "@/domain/booking";
import { FieldGroup, FormField } from "@/components/shared/FormField";

interface Props {
  companyProfile: CompanyProfile;
  eventSummary: EventSummary;
  onCompanyChange: (profile: CompanyProfile) => void;
  onSummaryChange: (summary: EventSummary) => void;
}

export function CoverDetailsForm({ companyProfile, eventSummary, onCompanyChange, onSummaryChange }: Props) {
  return (
    <div className="field-grid">
      <FieldGroup title="Company">
        <FormField label="Company Name" value={companyProfile.companyName} onChange={(companyName) => onCompanyChange({ ...companyProfile, companyName })} />
        <FormField label="Person Name" value={companyProfile.personName} onChange={(personName) => onCompanyChange({ ...companyProfile, personName })} />
        <FormField label="Logo" value={companyProfile.logo} onChange={(logo) => onCompanyChange({ ...companyProfile, logo })} placeholder="Paste logo URL or data URL" />
        <FormField label="Phone" value={companyProfile.phone} onChange={(phone) => onCompanyChange({ ...companyProfile, phone })} />
        <FormField label="WhatsApp" value={companyProfile.whatsapp} onChange={(whatsapp) => onCompanyChange({ ...companyProfile, whatsapp })} />
        <FormField label="Email" value={companyProfile.email} onChange={(email) => onCompanyChange({ ...companyProfile, email })} />
        <FormField label="Address" value={companyProfile.address} onChange={(address) => onCompanyChange({ ...companyProfile, address })} multiline />
      </FieldGroup>

      <FieldGroup title="Event">
        <FormField label="Event Name" value={eventSummary.eventName} onChange={(eventName) => onSummaryChange({ ...eventSummary, eventName })} />
        <FormField label="Start Date" type="date" value={eventSummary.dateRangeStart} onChange={(dateRangeStart) => onSummaryChange({ ...eventSummary, dateRangeStart })} />
        <FormField label="End Date" type="date" value={eventSummary.dateRangeEnd} onChange={(dateRangeEnd) => onSummaryChange({ ...eventSummary, dateRangeEnd })} />
        <FormField label="Total Timing" value={eventSummary.totalTiming} onChange={(totalTiming) => onSummaryChange({ ...eventSummary, totalTiming })} />
        <FormField label="Approximate Members" value={eventSummary.approximateMembers} onChange={(approximateMembers) => onSummaryChange({ ...eventSummary, approximateMembers })} />
        <FormField label="Venue Name" value={eventSummary.venueName} onChange={(venueName) => onSummaryChange({ ...eventSummary, venueName })} />
        <FormField label="Venue Address" value={eventSummary.venueAddress} onChange={(venueAddress) => onSummaryChange({ ...eventSummary, venueAddress })} multiline />
        <FormField label="General Notes" value={eventSummary.generalNotes} onChange={(generalNotes) => onSummaryChange({ ...eventSummary, generalNotes })} multiline />
      </FieldGroup>
    </div>
  );
}
